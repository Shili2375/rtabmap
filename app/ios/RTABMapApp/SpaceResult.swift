import SwiftUI
import SceneKit

struct SpaceResult: View {
    @ObservedObject var job: SpaceJob
    let back: () -> Void
    let original: () -> Void
    let append: () -> Void
    let share: ([URL]) -> Void
    @State private var consent=false
    @State private var copied=false
    @State private var tab=0
    @State private var raw=false
    @State private var selection: Int?
    @State private var entry=""
    @State private var height=""
    @State private var invalid=false
    @State private var revision=0

    private func exportPlan(_ model:SpacePlan,_ folder:URL) {
                        do {
                            let url=folder.appendingPathComponent("户型图.png")
                            let drawing=PlanDrawing(model:model)
                            let image=UIGraphicsImageRenderer(size:drawing.bounds.size).image { _ in
                                drawing.draw(drawing.bounds)
                            }
                            guard let data=image.pngData() else { throw SurveyError("无法生成图片") }
                            try data.write(to:url,options:.atomic)
                            share([url])
                        } catch { job.editError="导出失败，请检查剩余空间" }
    }
    private func copyTask() {
        guard let plan=job.plan, let data=try? JSONEncoder().encode(plan),
              let json=String(data:data,encoding:.utf8) else { return }
        let task="""
        请在 Shili2375/rtabmap 的 l10n/zh-CN 分支用下面的 JSON 重建空间。将 JSON 写入临时目录的 input.json，执行 python3 tools/SpaceRebuild/rebuild.py <input.json路径> <临时输出目录>。请检查实测约束与未确认段，返回 OBJ、SVG、误差报告和可下载的 ZIP。不要提交、推送或公开住宅数据。不得补齐未知尺寸。
        \(json)
        """
        UIPasteboard.general.setItems([["public.utf8-plain-text":task]],options:[.localOnly:true,.expirationDate:Date().addingTimeInterval(600)])
        copied=true
    }
    var body: some View {
        VStack(spacing:10) {
            if let model=job.plan, let folder=job.folder {
                HStack {
                    Button(action:back) { Image(systemName:"chevron.left").frame(width:40,height:44) }
                        .accessibilityLabel("扫描库")
                    Picker("结果",selection:$tab) {
                        Text("3D").tag(0)
                        Text("户型图").tag(1)
                    }.pickerStyle(.segmented)
                    Menu {
                        Button("打开原扫描",action:original)
                        Button("导出原扫描") { share([job.file]) }
                        Button("导出户型图") { exportPlan(model,folder) }
                        Button("导出结构数据") { share([folder.appendingPathComponent("plan.json")]) }
                    } label: { Text("导出").frame(width:50,height:44) }
                }
                if tab==0 {
                    SpaceScene(model:model,points:folder.appendingPathComponent("points.bin"),raw:raw)
                        .id(raw ? -1 : revision)
                    Picker("显示",selection:$raw) {
                        Text("原始").tag(true)
                        Text("优化").tag(false)
                    }.pickerStyle(.segmented).frame(maxWidth:220)
                    if raw { Text("原始采样点云 · 完整数据请打开原扫描").font(.caption) }
                } else {
                    PlanScroll(model:model) { i in
                        entry=model.edges[i].measured.map { String(Int(($0*1000).rounded())) } ?? ""
                        height=model.edges[i].measuredHeight.map { String(Int(($0*1000).rounded())) } ?? ""
                        invalid=false
                        selection=i
                    }.id(revision)
                    Text("蓝色 扫描估算   绿色 ✓ 实测校准   虚线 待确认").font(.caption)
                    Text("现场量好尺寸，轻点墙或门洞输入 · 双指缩放").font(.caption).foregroundColor(.secondary)
                }
                if tab==0 { Button("输入实测尺寸") { tab=1 } }
                if !model.note.isEmpty { Text(model.note).font(.footnote).padding(.horizontal) }
                if let message=job.editError { Text(message).foregroundColor(.red) }
                HStack(spacing:14) {
                    Button("追加扫描",action:append).buttonStyle(.bordered)
                    Button("Codex 重建") { consent=true }
                        .buttonStyle(.borderedProminent).disabled(model.edges.isEmpty && model.tiles.isEmpty)
                }.controlSize(.large)
            } else if let message=job.error {
                Spacer()
                Text(message).multilineTextAlignment(.center).padding()
                Button("从原扫描重试") { job.run() }.buttonStyle(.borderedProminent)
                Button("打开原扫描",action:original)
                Button("返回扫描库",action:back)
                Spacer()
            } else {
                Spacer()
                ProgressView()
                Text("已保存原扫描").font(.subheadline).foregroundColor(.secondary)
                Text(job.stage).font(.headline)
                Button("取消") { job.cancel() }.padding()
                Spacer()
            }
        }.frame(maxWidth:.infinity,maxHeight:.infinity)
        .padding(.vertical,8)
        .background(Color(uiColor:.systemBackground).ignoresSafeArea())
        .alert("复制 Codex 云端重建任务？",isPresented:$consent) {
            Button("复制任务") { copyTask() }
            Button("取消",role:.cancel) {}
        } message: {
            Text("包含户型位置、地面格和实测尺寸，不含照片、深度或点云。复制后在 Codex 云端选择项目和中文分支，粘贴并发送才会上传。")
        }
        .alert("已复制，10 分钟内有效",isPresented:$copied) {
            Button("打开 Codex") {
                if let url=URL(string:"https://chatgpt.com/codex") { UIApplication.shared.open(url) }
            }
            Button("完成",role:.cancel) {}
        } message: { Text("选择 Shili2375/rtabmap 的 l10n/zh-CN 分支，粘贴任务并发送。") }
        .overlay(alignment:.bottom) {
            if let i=selection, let edge=job.plan?.edges[i] {
                ZStack(alignment:.bottom) {
                    Color.black.opacity(0.32).ignoresSafeArea().onTapGesture { selection=nil }
                    VStack(spacing:12) {
                        HStack {
                            Text(edge.kind==1 ? "门洞宽度" : "墙段长度").font(.headline)
                            Spacer()
                            Button("取消") { selection=nil }
                        }
                        Text(String(format:"扫描估算 %.2f m · 仅校准此段",edge.estimate)).font(.footnote)
                        TextField("输入实测尺寸（毫米）",text:$entry).keyboardType(.numberPad).textFieldStyle(.roundedBorder)
                        TextField(edge.kind==1 ? "门洞净高（毫米，可选）" : "墙高（毫米，可选）",text:$height).keyboardType(.numberPad).textFieldStyle(.roundedBorder)
                        if invalid { Text("请输入有效的毫米数").foregroundColor(.red) }
                        HStack {
                            if edge.measured != nil {
                                Button("恢复估算") { job.correct(i,nil); revision+=1; selection=nil }
                            }
                            Spacer()
                            Button("保存") {
                                guard let mm=Int(entry), (1...100000).contains(mm) else { invalid=true; return }
                                let h=Int(height)
                                if !height.isEmpty && !(1...20000).contains(h ?? 0) { invalid=true; return }
                                job.correct(i,Double(mm)/1000,height:h.map { Double($0)/1000 })
                                revision+=1
                                selection=nil
                            }.buttonStyle(.borderedProminent)
                        }
                    }.padding(22).background(Color(uiColor:.systemBackground)).cornerRadius(22)
                }
            }
        }
    }
}

private struct PlanScroll: UIViewRepresentable {
    let model: SpacePlan
    let select:(Int)->Void
    func makeUIView(context:Context) -> ZoomPlan { ZoomPlan(model:model,select:select) }
    func updateUIView(_ view:ZoomPlan,context:Context) {}
}
private final class ZoomPlan: UIScrollView,UIScrollViewDelegate {
    let drawing:PlanDrawing
    init(model:SpacePlan,select:@escaping(Int)->Void) {
        drawing=PlanDrawing(model:model)
        super.init(frame:.zero)
        drawing.select=select
        delegate=self
        addSubview(drawing)
        contentSize=drawing.bounds.size
        maximumZoomScale=3
    }
    required init?(coder:NSCoder) { fatalError() }
    private var lastSize=CGSize.zero
    override func layoutSubviews() {
        super.layoutSubviews()
        if bounds.size != lastSize && bounds.width>0 && bounds.height>0 {
            lastSize=bounds.size
            minimumZoomScale=min(bounds.width,bounds.height)/drawing.bounds.width
            zoomScale=minimumZoomScale
        }
        let x=max(0,(bounds.width-contentSize.width)/2), y=max(0,(bounds.height-contentSize.height)/2)
        let inset=UIEdgeInsets(top:y,left:x,bottom:y,right:x)
        if contentInset != inset { contentInset=inset }
    }
    func viewForZooming(in scrollView:UIScrollView)->UIView? { drawing }
}

private final class PlanDrawing:UIView {
    let model:SpacePlan
    var select:((Int)->Void)?
    var centerPoint=CGPoint.zero
    var scale:CGFloat=1
    init(model:SpacePlan) {
        self.model=model
        super.init(frame:CGRect(x:0,y:0,width:1000,height:1000))
        backgroundColor = .white
        var box=CGRect.null
        for edge in model.displayed {
            for p in [edge.ends.0,edge.ends.1] { box=box.union(CGRect(origin:p,size:.zero)) }
        }
        for p in model.tiles {
            box=box.union(CGRect(x:Double(p[0])/5,y:Double(p[1])/5,width:0.2,height:0.2))
        }
        if !box.isNull {
            centerPoint=CGPoint(x:box.midX,y:box.midY)
            scale=820/max(1,box.width,box.height)
        }
        addGestureRecognizer(UITapGestureRecognizer(target:self,action:#selector(tapped(_:))))
    }
    required init?(coder:NSCoder) { fatalError() }
    func screen(_ p:CGPoint)->CGPoint {
        CGPoint(x:500+(p.x-centerPoint.x)*scale,y:500-(p.y-centerPoint.y)*scale)
    }
    @objc func tapped(_ tap:UITapGestureRecognizer) {
        let p=tap.location(in:self)
        var best:CGFloat=36
        var picked:Int?
        for (i,e) in model.displayed.enumerated() where e.kind != 2 {
            let a=screen(e.ends.0), b=screen(e.ends.1)
            let x=b.x-a.x,y=b.y-a.y
            let t=max(0,min(1,((p.x-a.x)*x+(p.y-a.y)*y)/max(1,x*x+y*y)))
            let d=hypot(p.x-a.x-t*x,p.y-a.y-t*y)
            if d<best { best=d; picked=i }
        }
        if let i=picked { select?(i) }
    }
    override func draw(_ rect:CGRect) {
        UIColor.white.setFill()
        UIRectFill(bounds)
        UIColor(red:0.88,green:0.94,blue:0.96,alpha:1).setFill()
        for t in model.tiles {
            let pt=screen(CGPoint(x:Double(t[0])/5,y:Double(t[1]+1)/5))
            UIRectFill(CGRect(x:pt.x,y:pt.y,width:scale/5,height:scale/5))
        }
        var labels=[CGRect]()
        for e in model.displayed {
            let a=screen(e.ends.0), b=screen(e.ends.1)
            let path=UIBezierPath()
            path.move(to:a); path.addLine(to:b)
            let color:UIColor=e.kind==2 ? .darkGray : (e.measured==nil ? .systemBlue : .systemGreen)
            color.setStroke()
            path.lineWidth=e.kind==0 ? 11 : 4
            if e.kind==2 { path.setLineDash([12,10],count:2,phase:0) }
            path.stroke()
            let attrs:[NSAttributedString.Key:Any]=[.font:UIFont.boldSystemFont(ofSize:24),.foregroundColor:color,.backgroundColor:UIColor.white]
            let size=e.label.size(withAttributes:attrs)
            for offset in [-36,10,-65,40,70] {
                let pos=CGPoint(x:min(990-size.width,max(10,(a.x+b.x-size.width)/2)),y:(a.y+b.y)/2+CGFloat(offset))
                let box=CGRect(origin:pos,size:size)
                if !labels.contains(where:{$0.intersects(box)}) || offset==70 {
                    e.label.draw(at:pos,withAttributes:attrs)
                    labels.append(box)
                    break
                }
            }
        }
        "扫描估算（蓝）   实测校准（绿）   待确认（虚线）".draw(at:CGPoint(x:24,y:953),withAttributes:[.font:UIFont.systemFont(ofSize:24),.foregroundColor:UIColor.darkGray])
    }
}

private struct SpaceScene:UIViewRepresentable {
    let model:SpacePlan
    let points:URL
    let raw:Bool
    func makeUIView(context:Context)->SCNView {
        let view=SCNView()
        let scene=SCNScene()
        view.scene=scene
        view.backgroundColor = .secondarySystemBackground
        view.allowsCameraControl=true
        view.autoenablesDefaultLighting=true
        let root=SCNNode()
        scene.rootNode.addChildNode(root)
        if raw, let data=try? Data(contentsOf:points), data.count>=16 {
            let count=data.count/16
            let xyz=SCNGeometrySource(data:data,semantic:.vertex,vectorCount:count,usesFloatComponents:true,componentsPerVector:3,bytesPerComponent:4,dataOffset:0,dataStride:16)
            let rgb=SCNGeometrySource(data:data,semantic:.color,vectorCount:count,usesFloatComponents:false,componentsPerVector:4,bytesPerComponent:1,dataOffset:12,dataStride:16)
            let element=SCNGeometryElement(indices:(0..<count).map { UInt32($0) },primitiveType:.point)
            element.pointSize=0.025
            element.minimumPointScreenSpaceRadius=1
            element.maximumPointScreenSpaceRadius=5
            let geo=SCNGeometry(sources:[xyz,rgb],elements:[element])
            geo.firstMaterial?.lightingModel = .constant
            let node=SCNNode(geometry:geo)
            node.eulerAngles.x = -.pi/2
            node.position.y = -Float(model.floor)
            root.addChildNode(node)
        } else {
            func box(_ x:Double,_ y:Double,_ z:Double,_ w:Double,_ h:Double,_ d:Double,_ angle:Double,_ tint:UIColor) {
                let shape=SCNBox(width:CGFloat(w),height:CGFloat(h),length:CGFloat(d),chamferRadius:0)
                shape.firstMaterial?.diffuse.contents=tint
                let n=SCNNode(geometry:shape)
                n.position=SCNVector3(Float(x),Float(z),Float(-y))
                n.eulerAngles.y=Float(angle)
                root.addChildNode(n)
            }
            for t in model.tiles {
                box((Double(t[0])+0.5)/5,(Double(t[1])+0.5)/5,-0.01,0.2,0.02,0.2,0,.lightGray)
            }
            for e in model.displayed where e.kind != 2 {
                let h=e.kind==0 ? (e.measuredHeight ?? e.height) : 0.025
                box((e.x+e.u)/2,(e.y+e.v)/2,h/2,e.length,h,0.055,atan2(e.v-e.y,e.u-e.x),
                    e.measured != nil ? .systemGreen : (e.kind==0 ? .systemTeal : .systemBlue))
            }
        }
        let (c,r)=root.boundingSphere
        let camera=SCNNode()
        camera.camera=SCNCamera()
        let radius=max(1,r)
        camera.position=SCNVector3(c.x+radius,c.y+2.1*radius,c.z+1.65*radius)
        camera.camera?.automaticallyAdjustsZRange=true
        camera.look(at:c)
        scene.rootNode.addChildNode(camera)
        view.pointOfView=camera
        view.defaultCameraController.target=c
        return view
    }
    func updateUIView(_ view:SCNView,context:Context) {}
}
