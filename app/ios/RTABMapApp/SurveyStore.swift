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
import ARKit
import simd

struct SurveyError: LocalizedError {
    let message: String
    var errorDescription: String? { message }
    init(_ text: String) { message = text }
}

struct SurveyProfile {
    let name: String
    let rate: String
    let speed: String
    let memory: String
    let density: Int
    let depth: Float

    static let all = [
        SurveyProfile(name: localized("Indoor detail"), rate:"3", speed:"0.2", memory:"300", density:0, depth:3),
        SurveyProfile(name: localized("Outdoor"), rate:"2", speed:"0.4", memory:"400", density:2, depth:5),
        SurveyProfile(name: localized("Building facade"), rate:"3", speed:"0.3", memory:"300", density:1, depth:5),
        SurveyProfile(name: localized("Stairs and corners"), rate:"5", speed:"0.1", memory:"200", density:1, depth:3),
        SurveyProfile(name: localized("Large spaces"), rate:"2", speed:"0.4", memory:"500", density:2, depth:5)
    ]

    func apply() {
        let settings = UserDefaults.standard
        settings.set(rate, forKey:"UpdateRate")
        settings.set(speed, forKey:"MaximumMotionSpeed")
        settings.set(memory, forKey:"MemoryLimit")
        settings.set(density, forKey:"PointCloudDensity")
        settings.set(depth, forKey:"MaxDepth")
        settings.set(false, forKey:"DatabaseInMemory")
    }
}

final class SurveyMonitor {
    private var stamp: TimeInterval = 0
    private var position = SIMD3<Float>(repeating: 0)
    private var features = Set<UInt64>()
    private var weakFrames = 0
    private var lastAlert: TimeInterval = 0
    var alerts = [String]()
    var lastBackup: TimeInterval = 0
    var saving = false
    var diskSource: URL?

    func resetTracking() {
        stamp = 0
        features.removeAll()
        weakFrames = 0
    }

    func update(_ frame: ARFrame, tracking: String) -> String? {
        let now = frame.timestamp
        guard now-stamp >= 0.4 else { return nil }
        let p = frame.camera.transform.columns.3
        let here = SIMD3<Float>(p.x,p.y,p.z)
        var current = Set<UInt64>()
        if let cloud = frame.rawFeaturePoints {
            for id in cloud.identifiers { current.insert(id) }
        }
        var warning = tracking
        if stamp > 0 && now-stamp < 1.5 && warning.isEmpty {
            let limit = UserDefaults.standard.float(forKey:"MaximumMotionSpeed")
            let common = features.intersection(current).count
            let available = min(features.count,current.count)
            weakFrames = available >= 20 && common*4 < available ? weakFrames+1 : 0
            if limit>0 && simd_distance(position,here)/Float(now-stamp) > limit {
                warning = localized("Please Slow Your Movement")
            } else if weakFrames>=2 {
                warning = localized("Low feature overlap. Return toward the last view.")
            }
        } else {
            weakFrames = 0
        }
        stamp = now
        features = current
        position = here
        guard !warning.isEmpty, now-lastAlert > 3 else { return nil }
        lastAlert = now
        alerts.append(DateFormatter.localizedString(from:Date(),dateStyle:.none,timeStyle:.medium)+"  "+warning)
        if alerts.count>50 { alerts.removeFirst() }
        return warning
    }
}

struct SurveySummary {
    var segments = [[CGPoint]]()
    var nodes = 0, invalid = 0, loops = 0
    var distance = 0.0
    var area: Double {
        segments.reduce(0) { sum,line in
            guard let first = line.first else { return sum }
            var low = first, high = first
            for p in line {
                low.x = min(low.x,p.x); low.y = min(low.y,p.y)
                high.x = max(high.x,p.x); high.y = max(high.y,p.y)
            }
            return sum + Double((high.x-low.x)*(high.y-low.y))
        }
    }
    var metrics: String {
        String(format:localized("%d nodes · %d loops · %d invalid poses"),nodes,loops,invalid)
        + String(format:"\n%.2f m  ·  %.2f m²",distance,area)
        + "  " + localized("Track bounds estimate")
    }
    func geometry() -> [[CGPoint]] {
        let all = segments.flatMap { $0 }
        guard let first = all.first else { return [] }
        var low = first, high = first
        for p in all {
            low.x = min(low.x,p.x); low.y = min(low.y,p.y)
            high.x = max(high.x,p.x); high.y = max(high.y,p.y)
        }
        let scale = min(280/max(0.01,high.x-low.x),140/max(0.01,high.y-low.y))
        return segments.map { line in
            line.map { p in
                CGPoint(x:160+(p.x-(low.x+high.x)/2)*scale,y:80-(p.y-(low.y+high.y)/2)*scale)
            }
        }
    }
    func thumbnail() -> UIImage {
        let lines = geometry()
        return UIGraphicsImageRenderer(size:CGSize(width:320,height:160)).image { ctx in
            UIColor.systemTeal.setStroke()
            ctx.cgContext.setLineWidth(3)
            for line in lines where !line.isEmpty {
                ctx.cgContext.addLines(between:line)
                ctx.cgContext.strokePath()
            }
        }
    }
}

enum SurveyStore {
    static let queue = DispatchQueue(label:"org.rtabmap.survey",qos:.utility)
    static let files = FileManager.default
    static var documents: URL { files.urls(for:.documentDirectory,in:.userDomainMask)[0] }
    static var root: URL { documents.appendingPathComponent("SurveyDesk",isDirectory:true) }
    static var backups: URL { root.appendingPathComponent("Versions",isDirectory:true) }
    static var enabled: Bool { UserDefaults.standard.object(forKey:"SurveyBackup") as? Bool ?? true }

    static func preview(_ file:URL) throws -> UIImage? {
        let db=try open(file)
        defer { sqlite3_close(db) }
        var image:UIImage?
        try query(db,"SELECT preview_image FROM Admin LIMIT 1") { row in
            let n=Int(sqlite3_column_bytes(row,0))
            if n>0, n<16000000, let p=sqlite3_column_blob(row,0) {
                image=UIImage(data:Data(bytes:p,count:n))
            }
        }
        return image
    }

    static func versions() -> [URL] {
        let urls = (try? files.contentsOfDirectory(at:backups,includingPropertiesForKeys:[.contentModificationDateKey])) ?? []
        return urls.filter { $0.pathExtension=="db" }.sorted { $0.lastPathComponent > $1.lastPathComponent }
    }

    private static func open(_ url: URL, write: Bool = false) throws -> OpaquePointer {
        var db: OpaquePointer?
        let flags = write ? SQLITE_OPEN_READWRITE | SQLITE_OPEN_CREATE : SQLITE_OPEN_READONLY
        guard sqlite3_open_v2(url.path,&db,flags,nil)==SQLITE_OK, let handle = db else {
            sqlite3_close(db)
            throw SurveyError(localized("Unable to open database"))
        }
        sqlite3_busy_timeout(handle,750)
        return handle
    }

    private static func query(_ db: OpaquePointer, _ sql: String, _ row: (OpaquePointer)->Void) throws {
        var stmt: OpaquePointer?
        guard sqlite3_prepare_v2(db,sql,-1,&stmt,nil)==SQLITE_OK, let cursor = stmt else {
            throw SurveyError(String(cString:sqlite3_errmsg(db)))
        }
        defer { sqlite3_finalize(cursor) }
        var code = sqlite3_step(cursor)
        while code==SQLITE_ROW {
            row(cursor)
            code = sqlite3_step(cursor)
        }
        if code != SQLITE_DONE { throw SurveyError(String(cString:sqlite3_errmsg(db))) }
    }

    // All snapshot tasks are serialized. Only verified files acquire a .db extension.
    static func snapshot(_ source: URL, auto: Bool = false, restore: Bool = false, destination:URL? = nil) throws -> URL {
        let base = restore ? documents : backups
        try files.createDirectory(at:base,withIntermediateDirectories:true)
        let id = String(Int(Date().timeIntervalSince1970*1000))+"-"+String(UUID().uuidString.prefix(6))
        let tag = restore ? "restored" : (auto ? "auto" : "manual")
        let shortName = String(source.deletingPathExtension().lastPathComponent.prefix(35))
        let dest = destination ?? base.appendingPathComponent("\(id)-\(tag)-\(shortName).db")
        let temp = dest.appendingPathExtension("part")
        defer { try? files.removeItem(at:temp) }
        let src = try open(source)
        defer { sqlite3_close(src) }
        let out = try open(temp,write:true)
        do {
            defer { sqlite3_close(out) }
            guard let job = sqlite3_backup_init(out,"main",src,"main") else {
                throw SurveyError(String(cString:sqlite3_errmsg(out)))
            }
            let deadline = ProcessInfo.processInfo.systemUptime + 120
            var code: Int32 = SQLITE_OK
            repeat {
                code = sqlite3_backup_step(job,256)
                if code==SQLITE_BUSY || code==SQLITE_LOCKED { sqlite3_sleep(50) }
            } while (code==SQLITE_OK || code==SQLITE_BUSY || code==SQLITE_LOCKED) && ProcessInfo.processInfo.systemUptime<deadline
            let finish = sqlite3_backup_finish(job)
            var valid = false, populated = false
            if code==SQLITE_DONE && finish==SQLITE_OK {
                try query(out,"PRAGMA quick_check(1)") { valid = String(cString:sqlite3_column_text($0,0))=="ok" }
                try query(out,"SELECT 1 FROM Node LIMIT 1") { _ in populated = true }
            }
            guard valid && populated else {
                throw SurveyError(localized("Snapshot unavailable. Check saved nodes and free space."))
            }
        }
        try files.moveItem(at:temp,to:dest)
        if auto {
            let recent = versions().filter { $0.lastPathComponent.split(separator:"-").dropFirst(2).first == "auto" }
            for old in recent.dropFirst(5) {
                if (try? files.removeItem(at:old)) != nil {
                    UserDefaults.standard.removeObject(forKey:"SurveyAlerts/"+old.lastPathComponent)
                }
            }
        }
        return dest
    }

    static func summary(_ url: URL) throws -> SurveySummary {
        let db = try open(url)
        defer { sqlite3_close(db) }
        var hasVersion = false
        try query(db,"SELECT version FROM Admin WHERE version IS NOT NULL LIMIT 1") { _ in hasVersion = true }
        guard hasVersion else { throw SurveyError(localized("Unable to open database")) }
        var result = SurveySummary()
        var last: SIMD3<Double>?
        var group: Int32?
        try query(db,"SELECT map_id,pose FROM Node WHERE id>0 ORDER BY id") { s in
            result.nodes += 1
            guard sqlite3_column_bytes(s,1)==48, let bytes = sqlite3_column_blob(s,1) else {
                result.invalid += 1; last = nil; return
            }
            var pose = [Float](repeating:0,count:12)
            _ = pose.withUnsafeMutableBytes { memcpy($0.baseAddress!,bytes,48) }
            guard pose.allSatisfy({$0.isFinite}), pose.prefix(3).contains(where:{$0 != 0}) else {
                result.invalid += 1; last = nil; return
            }
            let pos = SIMD3<Double>(Double(pose[3]),Double(pose[7]),Double(pose[11]))
            let map = sqlite3_column_int(s,0)
            if let previous = last, map==group {
                result.distance += simd_distance(pos,previous)
            } else {
                result.segments.append([])
            }
            let index = result.segments.count-1
            result.segments[index].append(CGPoint(x:CGFloat(pos.x),y:CGFloat(pos.y)))
            group = map
            last = pos
        }
        try query(db,"SELECT COUNT(*) FROM Link WHERE type=1 AND from_id<to_id") { result.loops = Int(sqlite3_column_int($0,0)) }
        return result
    }

    static func report(_ file: URL, into folder: URL) throws -> URL {
        let info = try summary(file)
        let points = info.geometry().map { line -> String in
            let xy = line.map { "\(Double($0.x)),\(Double($0.y))" }.joined(separator:" ")
            return "<polyline points=\"\(xy)\" stroke=\"#08786b\" stroke-width=\"2\" fill=\"none\"/>"
        }.joined()
        let name = file.lastPathComponent
        let defaults = UserDefaults.standard
        let records = defaults.stringArray(forKey:"SurveyMeasures/"+name) ?? []
        let alerts = defaults.stringArray(forKey:"SurveyAlerts/"+name) ?? []
        func safe(_ text:String)->String {
            text.replacingOccurrences(of:"&",with:"&amp;").replacingOccurrences(of:"<",with:"&lt;").replacingOccurrences(of:">",with:"&gt;")
        }
        let title = localized("Survey report")
        let details = ([info.metrics,localized("Raw trajectories. Per-segment bounds may overlap."),
                        localized("Measurements")] + records + [localized("Recent tracking alerts")] + alerts).joined(separator:"\n")
        let body = """
        <!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">
        <style>body{font:16px system-ui;margin:24px;color:#163b46}pre{white-space:pre-wrap;font:inherit}</style>
        <h1>\(title)</h1><b>\(safe(name))</b><p>\(Date().description)</p>
        <svg viewBox="0 0 320 160">\(points)</svg><pre>\(safe(details))</pre>
        """
        let output = folder.appendingPathComponent("report.html")
        try body.write(to:output,atomically:true,encoding:.utf8)
        return output
    }
}
