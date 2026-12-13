/*
Copyright (c) 2010-2026, Mathieu Labbe - IntRoLab - Universite de Sherbrooke
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:
    * Redistributions of source code must retain the above copyright
      notice, this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above copyright
      notice, this list of conditions and the following disclaimer in the
      documentation and/or other materials provided with the distribution.
    * Neither the name of the Universite de Sherbrooke nor the
      names of its contributors may be used to endorse or promote products
      derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY
DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
(INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/

import UIKit
import simd

private extension SurveyPoint {
    var position: SIMD3<Float> { SIMD3(x,y,z) }
}

private final class SurveyCanvas: UIView {
    var preview: UIImage?
    var selected = [CGPoint]()
    var pointTapped: ((CGPoint)->Void)?
    override func draw(_ rect:CGRect) {
        preview?.draw(in:bounds)
        guard let ctx = UIGraphicsGetCurrentContext(), !selected.isEmpty else { return }
        UIColor.systemOrange.setStroke()
        ctx.setLineWidth(2)
        ctx.addLines(between:selected)
        ctx.strokePath()
        for p in selected { ctx.strokeEllipse(in:CGRect(x:p.x-5,y:p.y-5,width:10,height:10)) }
    }
    override func touchesEnded(_ touches:Set<UITouch>,with event:UIEvent?) {
        if let tap = touches.first { pointTapped?(tap.location(in:self)) }
    }
}

final class SurveyEditor: UIViewController {
    private let project:URL
    private let directory:URL
    private let canvas = SurveyCanvas()
    private let message = UILabel()
    private let mode = UISegmentedControl(items:[localized("Distance"),localized("Area"),localized("Crop")])
    private var points:[SurveyPoint]
    private var undo:[SurveyPoint]?
    private var picks = [SurveyPoint]()
    private var center = CGPoint.zero
    private var scale:CGFloat = 1
    private var oldSize = CGSize.zero
    private var revision = 0

    init(points:[SurveyPoint],project:URL,directory:URL) {
        self.points = points
        self.project = project
        self.directory = directory
        super.init(nibName:nil,bundle:nil)
    }

    required init?(coder:NSCoder) { fatalError("Programmatic controller") }

    nonisolated static func read(_ url:URL,_ count:Int) throws -> [SurveyPoint] {
        let data = try Data(contentsOf:url)
        guard count>0, count<=500000, data.count==count*MemoryLayout<SurveyPoint>.stride else {
            throw SurveyError(localized("Invalid cloud data"))
        }
        var points = [SurveyPoint](repeating:SurveyPoint(),count:count)
        _ = points.withUnsafeMutableBytes { data.copyBytes(to:$0) }
        return points
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        title = project.lastPathComponent
        view.backgroundColor = .systemBackground
        navigationItem.rightBarButtonItem = UIBarButtonItem(barButtonSystemItem:.action,target:self,action:#selector(exportCloud))
        canvas.backgroundColor = UIColor(red:0.06,green:0.13,blue:0.2,alpha:1)
        canvas.pointTapped = { [weak self] in self?.tap($0) }
        message.numberOfLines = 3
        message.font = .preferredFont(forTextStyle:.footnote)
        mode.selectedSegmentIndex = 0
        mode.addTarget(self,action:#selector(reset),for:.valueChanged)
        let actions = UIStackView()
        actions.distribution = .fillEqually
        let controls:[(String,Selector)] = [(localized("Finish"),#selector(finish)),(localized("Denoise"),#selector(denoise)),
            (localized("Ground"),#selector(ground)),(localized("Undo"),#selector(revert))]
        for (text,selector) in controls {
            let button = UIButton(type:.system)
            button.setTitle(text,for:.normal)
            button.addTarget(self,action:selector,for:.touchUpInside)
            actions.addArrangedSubview(button)
        }
        let layout = UIStackView(arrangedSubviews:[mode,canvas,message,actions])
        layout.axis = .vertical
        layout.spacing = 8
        layout.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(layout)
        let guide = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([layout.leadingAnchor.constraint(equalTo:guide.leadingAnchor,constant:12),
            layout.trailingAnchor.constraint(equalTo:guide.trailingAnchor,constant:-12),
            layout.topAnchor.constraint(equalTo:guide.topAnchor,constant:10),
            layout.bottomAnchor.constraint(equalTo:guide.bottomAnchor,constant:-10),
            actions.heightAnchor.constraint(equalToConstant:44)])
        reset()
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        if oldSize != canvas.bounds.size && canvas.bounds.width>10 && canvas.bounds.height>10 {
            oldSize = canvas.bounds.size
            drawCloud()
        }
    }

    @objc private func reset() {
        picks.removeAll()
        canvas.selected.removeAll()
        canvas.setNeedsDisplay()
        message.text = "\(points.count) · " + [localized("Top view. Tap two points for 3D distance."),
            localized("Tap boundary points in order, then Finish for XY area."),
            localized("Tap opposite corners to keep the enclosed region at all heights.")][mode.selectedSegmentIndex]
    }

    private func project(_ p:SurveyPoint)->CGPoint {
        CGPoint(x:canvas.bounds.midX+(CGFloat(p.x)-center.x)*scale,y:canvas.bounds.midY-(CGFloat(p.y)-center.y)*scale)
    }

    private func drawCloud() {
        reset()
        guard let first = points.first else { return }
        var low = first.position, high = low
        for p in points {
            low = simd_min(low,p.position)
            high = simd_max(high,p.position)
        }
        center = CGPoint(x:CGFloat(low.x+high.x)/2,y:CGFloat(low.y+high.y)/2)
        scale = min((canvas.bounds.width-10)/CGFloat(max(0.01,high.x-low.x)),(canvas.bounds.height-10)/CGFloat(max(0.01,high.y-low.y)))
        let w = Int(canvas.bounds.width*2), h = Int(canvas.bounds.height*2)
        guard w>0, h>0 else { return }
        var pixels = [UInt8](repeating:0,count:w*h*4)
        var z = [Float](repeating:-Float.infinity,count:w*h)
        for p in points {
            let xy = project(p)
            let x = Int(xy.x*2), y = Int(xy.y*2)
            guard x>=0, y>=0, x<w, y<h else { continue }
            let i = y*w+x
            if p.z>=z[i] {
                z[i] = p.z
                pixels[i*4] = p.r
                pixels[i*4+1] = p.g
                pixels[i*4+2] = p.b
                pixels[i*4+3] = 255
            }
        }
        if let provider = CGDataProvider(data:Data(pixels) as CFData),
           let image = CGImage(width:w,height:h,bitsPerComponent:8,bitsPerPixel:32,bytesPerRow:w*4,
              space:CGColorSpaceCreateDeviceRGB(),bitmapInfo:CGBitmapInfo(rawValue:CGImageAlphaInfo.last.rawValue),
              provider:provider,decode:nil,shouldInterpolate:false,intent:.defaultIntent) {
            canvas.preview = UIImage(cgImage:image)
        }
        canvas.setNeedsDisplay()
    }

    private func tap(_ xy:CGPoint) {
        if mode.selectedSegmentIndex==2 {
            canvas.selected.append(xy)
            if canvas.selected.count==2 {
                let a = canvas.selected[0]
                let rect = CGRect(x:min(a.x,xy.x),y:min(a.y,xy.y),width:abs(xy.x-a.x),height:abs(xy.y-a.y))
                edit(points.filter { rect.contains(project($0)) })
            }
        } else {
            var best:CGFloat = 18*18
            var match:SurveyPoint?
            for p in points {
                let v = project(p)
                let d = (v.x-xy.x)*(v.x-xy.x)+(v.y-xy.y)*(v.y-xy.y)
                if d<best || (d==best && p.z > (match?.z ?? -Float.infinity)) {
                    best = d
                    match = p
                }
            }
            guard let point = match else { message.text = localized("Tap closer to a point"); return }
            picks.append(point)
            canvas.selected.append(project(point))
            if mode.selectedSegmentIndex==0 && picks.count==2 { finish() }
        }
        canvas.setNeedsDisplay()
    }

    @objc private func finish() {
        var result:String
        if mode.selectedSegmentIndex==0 && picks.count==2 {
            result = String(format:"3D  %.3f m",Double(simd_distance(picks[0].position,picks[1].position)))
        } else if mode.selectedSegmentIndex==1 && picks.count>=3 {
            var twice = 0.0
            for i in picks.indices {
                let a = picks[i], b = picks[(i+1)%picks.count]
                twice += Double(a.x)*Double(b.y)-Double(a.y)*Double(b.x)
            }
            result = String(format:"XY  %.3f m²",abs(twice)/2)
        } else { reset(); return }
        let key = "SurveyMeasures/"+project.lastPathComponent
        var values = UserDefaults.standard.stringArray(forKey:key) ?? []
        values.append(result)
        UserDefaults.standard.set(values,forKey:key)
        reset()
        message.text = result+" · "+localized("Recorded in report")
    }

    private func edit(_ new:[SurveyPoint]) {
        guard !new.isEmpty else { reset(); message.text = localized("No points retained. Edit cancelled."); return }
        revision += 1
        undo = points
        points = new
        drawCloud()
    }

    @objc private func revert() {
        if let prior = undo { edit(prior); undo = nil } else { reset() }
    }

    @objc private func denoise() {
        let source = points, version = revision
        let progress = UIActivityIndicatorView(style:.medium)
        progress.startAnimating()
        navigationItem.titleView = progress
        message.text = localized("Removing isolated points…")
        SurveyStore.queue.async {
            // Isolated 10 cm voxels with no adjacent occupied cell are noise candidates.
            func voxel(_ p:SurveyPoint)->SIMD3<Int> {
                SIMD3(Int(floor(p.x*10)),Int(floor(p.y*10)),Int(floor(p.z*10)))
            }
            var bins = [SIMD3<Int>:Int]()
            for p in source { bins[voxel(p),default:0] += 1 }
            let result = source.filter { p in
                let k = voxel(p)
                if (bins[k] ?? 0)>1 { return true }
                for x in -1...1 {
                    for y in -1...1 {
                        for z in -1...1 where x != 0 || y != 0 || z != 0 {
                            if bins[k &+ SIMD3(x,y,z)] != nil { return true }
                        }
                    }
                }
                return false
            }
            DispatchQueue.main.async {
                self.navigationItem.titleView = nil
                if version==self.revision { self.edit(result) }
            }
        }
    }

    @objc private func ground() {
        let sorted = points.map{$0.z}.sorted()
        var counts = [Int:Int]()
        for value in sorted.prefix(max(1,sorted.count/3)) { counts[Int(floor(value*20)),default:0] += 1 }
        guard let band = counts.max(by:{$0.value<$1.value}) else { return }
        let height = (Float(band.key)+0.5)/20
        let filtered = points.filter { abs($0.z-height)>0.05 }
        let version = revision
        let question = String(format:localized("Ground candidate at %.2f m. Remove %d points within ±5 cm?"),Double(height),points.count-filtered.count)
        let alert = UIAlertController(title:localized("Ground"),message:question,preferredStyle:.alert)
        alert.addAction(UIAlertAction(title:localized("Cancel"),style:.cancel))
        alert.addAction(UIAlertAction(title:localized("Remove"),style:.default) { _ in if self.revision==version { self.edit(filtered) } })
        present(alert,animated:true)
    }

    @objc private func exportCloud() {
        let out = directory.appendingPathComponent("edited-"+UUID().uuidString+".ply")
        let source = points
        SurveyStore.queue.async {
            let ok = source.withUnsafeBufferPointer { surveyWriteNative(out.path,$0.baseAddress,Int32($0.count)) }
            DispatchQueue.main.async {
                guard ok else { self.message.text = localized("Export failed"); return }
                let share = UIActivityViewController(activityItems:[out],applicationActivities:nil)
                share.popoverPresentationController?.barButtonItem = self.navigationItem.rightBarButtonItem
                self.present(share,animated:true)
            }
        }
    }
}
