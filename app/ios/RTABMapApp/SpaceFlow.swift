import UIKit
import SwiftUI
import CryptoKit
import ARKit

struct SpaceLibrary: View {
    let files: [URL]
    let choose: (URL) -> Void
    let start: () -> Void
    let advanced: () -> Void
    let desk: () -> Void
    var body: some View {
        VStack(spacing: 14) {
            HStack {
                Text("扫描库").font(.largeTitle.bold())
                Spacer()
                Menu {
                    Button("测绘工作台",action:desk)
                    Button("其他模式与高级设置",action:advanced)
                } label: {
                    Image(systemName:"ellipsis.circle").font(.title2).frame(width:44,height:44)
                }.accessibilityLabel("更多")
            }.padding(.horizontal,20)
            if files.isEmpty {
                Spacer()
                Image(systemName:"viewfinder").font(.system(size:56)).foregroundColor(.teal)
                Text("空间扫描").font(.title2.bold())
                Text("围绕房间慢慢走，让墙角和地面入镜。")
                    .foregroundColor(.secondary).font(.subheadline)
                Spacer()
            } else {
                ScrollView {
                    LazyVGrid(columns:[GridItem(.adaptive(minimum:150),spacing:14)],spacing:20) {
                        ForEach(files,id:\.self) { url in
                            Button { choose(url) } label: { SpaceTile(file:url) }
                                .buttonStyle(.plain)
                        }
                    }.padding(.horizontal,20)
                }
            }
            Button(action:start) {
                Label("开始扫描",systemImage:"plus").font(.headline)
                    .frame(maxWidth:.infinity).frame(height:58)
                    .background(Color.accentColor).foregroundColor(.white).cornerRadius(18)
            }.padding(.horizontal,20).padding(.bottom,8)
        }.background(Color(uiColor:.systemGroupedBackground).ignoresSafeArea())
    }
}

private struct SpaceTile: View {
    let file: URL
    @State private var preview: UIImage?
    var body: some View {
        VStack(alignment:.leading,spacing:8) {
            ZStack {
                Color(uiColor:.secondarySystemGroupedBackground)
                if let img=preview {
                    Image(uiImage:img).resizable().scaledToFit()
                } else {
                    Image(systemName:"cube").font(.largeTitle).foregroundColor(.secondary)
                }
            }.frame(height:124).cornerRadius(14)
            Text(file.deletingPathExtension().lastPathComponent).font(.subheadline.bold()).lineLimit(1)
        }.onAppear {
            guard preview == nil else { return }
            SurveyStore.queue.async {
                let image = (try? SurveyStore.preview(file)) ?? (try? SurveyStore.summary(file))?.thumbnail()
                DispatchQueue.main.async { preview=image }
            }
        }
    }
}

struct SpaceEdge: Codable {
    var x,y,u,v,height: Double
    var kind: Int
    var measured: Double?
    var measuredHeight: Double?
    var estimate: Double { hypot(u-x,v-y) }
    var length: Double { measured ?? estimate }
    var label: String {
        if kind==2 { return "待确认" }
        return (kind==1 ? "门洞 " : "") + String(format:"%.2f m",length) + (measured == nil ? "" : " ✓")
    }
    // Keep the midpoint anchored. Do not propagate a correction across the plan.
    var ends: (CGPoint,CGPoint) {
        let s = length / max(estimate,0.0001)
        let dx=(u-x)*s, dy=(v-y)*s
        return (CGPoint(x:(x+u-dx)/2,y:(y+v-dy)/2),CGPoint(x:(x+u+dx)/2,y:(y+v+dy)/2))
    }
}
struct SpaceTie: Codable {
    let a,b:Int
    let length:Double
}
struct SpacePlan: Codable {
    var ties:[SpaceTie]?
    func endpoint(_ ref:Int)->CGPoint {
        let ends=displayed[ref/2].ends
        return ref%2==0 ? ends.0 : ends.1
    }

    var frames,missing,noRGB: Int
    var floor: Double
    var tiles: [[Int]]
    var edges: [SpaceEdge]
    // Move only the two jambs belonging to a calibrated opening. Neighbouring
    // independent wall measurements are left untouched.
    var displayed:[SpaceEdge] {
        var result=edges
        for door in edges where door.kind==1 && door.measured != nil {
            for i in edges.indices where edges[i].kind==0 && edges[i].measured==nil {
                let wall=edges[i]
                if hypot(wall.u-door.x,wall.v-door.y)<0.002 {
                    result[i].u=Double(door.ends.0.x)
                    result[i].v=Double(door.ends.0.y)
                }
                if hypot(wall.x-door.u,wall.y-door.v)<0.002 {
                    result[i].x=Double(door.ends.1.x)
                    result[i].y=Double(door.ends.1.y)
                }
            }
        }
        return result
    }
    var note: String {
        var parts=[String]()
        if noRGB>0 { parts.append("\(noRGB) 帧缺彩色图，仅用深度") }
        if missing>0 { parts.append("\(missing) 帧缺深度") }
        if tiles.isEmpty { parts.append("地面待确认") }
        if !edges.contains(where:{$0.kind==0}) { parts.append("墙面证据不足，沿墙角补扫") }
        if edges.contains(where:{$0.kind==2}) { parts.append("请从两侧补扫虚线处") }
        else if !edges.contains(where:{$0.kind==1}) { parts.append("门洞待确认") }
        return parts.joined(separator:" · ")
    }
}

final class SpaceJob: ObservableObject {
    @Published var stage = "正在读取原扫描"
    @Published var plan: SpacePlan?
    @Published var error: String?
    @Published var editError: String?
    let file: URL
    private(set) var folder: URL?
    private let lock=NSLock()
    private var stopped=false
    init(_ url: URL) { file=url }
    func cancel() {
        lock.lock()
        stopped=true
        lock.unlock()
        stage="正在取消，保留原扫描"
    }
    private func checkpoint(_ code:Int32) -> Bool {
        lock.lock()
        defer { lock.unlock() }
        if stopped { return false }
        if code>0 {
            let message=code==1 ? "正在识别墙和门洞" : "正在生成户型图"
            DispatchQueue.main.async { self.stage=message }
        }
        return true
    }
    func run() {
        stopped=false
        error=nil
        stage="正在读取关键帧和相机位姿"
        SurveyStore.queue.async {
            do {
                let plan=try self.reconstruct()
                DispatchQueue.main.async {
                    if self.checkpoint(0) { self.plan=plan }
                    else { self.error="已取消，原扫描仍可打开。" }
                }
            } catch {
                DispatchQueue.main.async { self.error=error.localizedDescription }
            }
        }
    }
    private func reconstruct() throws -> SpacePlan {
        let fm=FileManager.default
        let root=SurveyStore.root.appendingPathComponent("Spaces")
        try fm.createDirectory(at:root,withIntermediateDirectories:true)
        let handle=try FileHandle(forReadingFrom:file)
        defer { try? handle.close() }
        var hash=SHA256()
        let cancelled=SurveyError("已取消，原扫描仍可打开。")
        while let chunk=try handle.read(upToCount:1048576), !chunk.isEmpty {
            guard checkpoint(0) else { throw cancelled }
            hash.update(data:chunk)
        }
        let key=hash.finalize().map{String(format:"%02x",$0)}.joined()
        let dest=root.appendingPathComponent(key)
        folder=dest
        func read(_ base:URL) throws -> SpacePlan {
            let data=try Data(contentsOf:base.appendingPathComponent("plan.json"))
            return try JSONDecoder().decode(SpacePlan.self,from:data)
        }
        if let cached=try? read(dest), fm.fileExists(atPath:dest.appendingPathComponent("points.bin").path) { return cached }
        let tmp=root.appendingPathComponent(UUID().uuidString)
        try fm.createDirectory(at:tmp,withIntermediateDirectories:true)
        defer { try? fm.removeItem(at:tmp) }
        let result=spaceBuild(file.path,tmp.path,true,Unmanaged.passUnretained(self).toOpaque()) { ptr,stage in
            guard let ptr=ptr else { return false }
            return Unmanaged<SpaceJob>.fromOpaque(ptr).takeUnretainedValue().checkpoint(stage)
        }
        guard result != 0 && checkpoint(0) else { throw cancelled }
        let errors:[Int32:String]=[-1:"无法读取数据库",-2:"缺少可关联的相机位姿",-3:"缺少可用的单相机校准或深度未对齐",-4:"没有可用深度，无法生成尺寸",-5:"无法保存模型，请检查剩余空间"]
        guard result==1 else { throw SurveyError(errors[result] ?? "本机建模失败，原扫描已保留") }
        let model=try read(tmp)
        if fm.fileExists(atPath:dest.path) {
            try fm.moveItem(at:dest,to:root.appendingPathComponent("previous-"+UUID().uuidString))
        }
        try fm.moveItem(at:tmp,to:dest)
        return model
    }
    func correct(_ index:Int,_ value:Double?,height:Double? = nil) {
        guard var model=plan else { return }
        model.edges[index].measured=value
        model.edges[index].measuredHeight=height
        persist(model)
    }
    func setTies(_ ties:[SpaceTie]) {
        guard var model=plan else { return }
        model.ties=ties
        persist(model)
    }
    private func persist(_ model:SpacePlan) {
        guard let dir=folder else { return }
        do {
            try JSONEncoder().encode(model).write(to:dir.appendingPathComponent("plan.json"),options:.atomic)
            plan=model
            editError=nil
        } catch { editError="校准未保存，请检查剩余空间" }
    }
}

// Dots indicate only currently visible, high-confidence depth samples.
final class SpaceHUD: UIView {
    let main=UIButton(type:.system), secondary=UIButton(type:.system)
    let dots=CAShapeLayer()
    private var last: TimeInterval=0
    override init(frame:CGRect) {
        super.init(frame:frame)
        layer.addSublayer(dots)
        dots.fillColor=UIColor.systemMint.withAlphaComponent(0.66).cgColor
        for button in [main,secondary] {
            button.translatesAutoresizingMaskIntoConstraints=false
            button.tintColor = .white
            button.titleLabel?.font = .boldSystemFont(ofSize:18)
            addSubview(button)
        }
        main.layer.cornerRadius=32
        secondary.layer.cornerRadius=22
        secondary.backgroundColor=UIColor.black.withAlphaComponent(0.58)
        NSLayoutConstraint.activate([
            main.widthAnchor.constraint(equalToConstant:158),main.heightAnchor.constraint(equalToConstant:64),
            main.centerXAnchor.constraint(equalTo:centerXAnchor),main.bottomAnchor.constraint(equalTo:safeAreaLayoutGuide.bottomAnchor,constant:-18),
            secondary.widthAnchor.constraint(equalToConstant:76),secondary.heightAnchor.constraint(equalToConstant:44),
            secondary.trailingAnchor.constraint(equalTo:main.leadingAnchor,constant:-6),secondary.centerYAnchor.constraint(equalTo:main.centerYAnchor)
        ])
    }
    required init?(coder:NSCoder) { fatalError() }
    func show(_ started:Bool,_ paused:Bool) {
        main.setTitle(started ? "结束扫描" : "开始",for:.normal)
        main.backgroundColor=started ? .systemRed : .systemBlue
        secondary.setTitle(started ? (paused ? "继续" : "暂停") : "返回",for:.normal)
        if paused || !started { dots.path=nil }
    }
    func update(_ frame:ARFrame,_ orientation:UIInterfaceOrientation) {
        guard frame.timestamp-last>0.13 else { return }
        last=frame.timestamp
        dots.path=nil
        guard case .normal=frame.camera.trackingState, let depth=frame.sceneDepth,
              let map=depth.confidenceMap, bounds.width>0 else { return }
        let matrix=frame.displayTransform(for:orientation,viewportSize:bounds.size)
        CVPixelBufferLockBaseAddress(map,.readOnly)
        defer { CVPixelBufferUnlockBaseAddress(map,.readOnly) }
        guard let bytes=CVPixelBufferGetBaseAddress(map)?.assumingMemoryBound(to:UInt8.self) else { return }
        let w=CVPixelBufferGetWidth(map), h=CVPixelBufferGetHeight(map)
        let path=UIBezierPath()
        for y in stride(from:4,to:h,by:14) {
            for x in stride(from:4,to:w,by:14) where bytes[y*CVPixelBufferGetBytesPerRow(map)+x]==UInt8(ARConfidenceLevel.high.rawValue) {
                let p=CGPoint(x:CGFloat(x)/CGFloat(w),y:CGFloat(y)/CGFloat(h)).applying(matrix)
                path.append(UIBezierPath(ovalIn:CGRect(x:p.x*bounds.width,y:p.y*bounds.height,width:3,height:3)))
            }
        }
        dots.path=path.cgPath
    }
}
