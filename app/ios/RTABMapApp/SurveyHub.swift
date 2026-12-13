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

final class SurveyHub: UITableViewController {
    var projects = [URL]()
    var openFile: ((URL)->Void)?
    var applySettings: (()->Void)?
    private var versions = [URL]()
    private var summaries = [URL:SurveySummary]()
    private var selected = Set<URL>()
    private var batch = false
    private var working = false
    private var cancelled = false
    private let preferences = UserDefaults.standard

    override func viewDidLoad() {
        super.viewDidLoad()
        title = localized("Survey Desk")
        navigationItem.leftBarButtonItem = UIBarButtonItem(title:localized("OK"),style:.done,target:self,action:#selector(closeDesk))
        navigationItem.rightBarButtonItem = UIBarButtonItem(title:localized("Batch"),style:.plain,target:self,action:#selector(toggleBatch))
        tableView.rowHeight = UITableView.automaticDimension
        tableView.estimatedRowHeight = 70
        versions = SurveyStore.versions()
        for file in projects {
            SurveyStore.queue.async { [weak self] in
                guard self != nil, let info = try? SurveyStore.summary(file) else { return }
                DispatchQueue.main.async {
                    self?.summaries[file] = info
                    self?.tableView.reloadData()
                }
            }
        }
    }

    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        versions = SurveyStore.versions()
        tableView.reloadData()
    }

    @objc private func closeDesk() {
        if working { cancelled = true; navigationItem.prompt = localized("Stopping after this project"); return }
        dismiss(animated:true)
    }

    @objc private func toggleBatch() {
        if batch && !selected.isEmpty {
            let jobs = projects.filter { selected.contains($0) }
            run(jobs,edit:false)
        } else {
            batch.toggle()
            navigationItem.rightBarButtonItem?.title = batch ? localized("Run selected") : localized("Batch")
            tableView.reloadData()
        }
    }

    override func numberOfSections(in tableView: UITableView) -> Int { 3 }

    override func tableView(_ tableView: UITableView, titleForHeaderInSection section: Int) -> String? {
        [localized("Capture settings"),localized("Projects"),localized("Snapshots · tap to restore a copy")][section]
    }

    override func tableView(_ tableView: UITableView, titleForFooterInSection section: Int) -> String? {
        if section==0 {
            return localized("Auto backup keeps five verified snapshots of disk-based new scans. In-memory changes are excluded.")
        }
        if section==1 {
            return localized("Batch jobs create optimized poses, a report and a sampled PLY when depth is available. Keep the app in the foreground.")
        }
        return nil
    }

    override func tableView(_ tableView:UITableView, numberOfRowsInSection section:Int)->Int {
        [3,projects.count,versions.count][section]
    }

    override func tableView(_ tableView:UITableView, cellForRowAt index:IndexPath)->UITableViewCell {
        let cell = UITableViewCell(style:.subtitle,reuseIdentifier:nil)
        cell.textLabel?.numberOfLines = 0
        cell.detailTextLabel?.numberOfLines = 0
        cell.detailTextLabel?.textColor = .secondaryLabel
        cell.accessoryType = .disclosureIndicator
        if index.section==0 {
            let profile = preferences.integer(forKey:"PointCloudDensity")
            let labels = [localized("Scene presets"),localized("Preview density and memory"),localized("Auto backup · every 5 min")]
            cell.textLabel?.text = labels[index.row]
            if index.row==0 {
                cell.detailTextLabel?.text = "\(preferences.string(forKey:"UpdateRate") ?? "—") Hz · \(preferences.float(forKey:"MaxDepth")) m"
            } else if index.row==1 {
                cell.detailTextLabel?.text = String(format:localized("Level %d of 4 · node limit %d (0 = unlimited)"),profile+1,preferences.integer(forKey:"MemoryLimit"))
            } else {
                let control = UISwitch()
                control.isOn = SurveyStore.enabled
                control.addTarget(self,action:#selector(backupChanged(_:)),for:.valueChanged)
                cell.accessoryView = control
                cell.selectionStyle = .none
            }
        } else {
            let file = (index.section==1 ? projects : versions)[index.row]
            cell.textLabel?.text = file.lastPathComponent
            let date = (try? file.resourceValues(forKeys:[.contentModificationDateKey]))?.contentModificationDate
            let time = date.map { DateFormatter.localizedString(from:$0,dateStyle:.short,timeStyle:.short) } ?? ""
            let info = summaries[file]
            cell.detailTextLabel?.text = [time+" · "+file.fileSizeString,info?.metrics].compactMap{$0}.joined(separator:"\n")
            if let info = info {
                let image = info.thumbnail()
                cell.imageView?.image = UIGraphicsImageRenderer(size:CGSize(width:65,height:46)).image { _ in
                    image.draw(in:CGRect(x:0,y:7,width:65,height:32))
                }
            }
            if index.section==1 && batch { cell.accessoryType = selected.contains(file) ? .checkmark : .none }
        }
        return cell
    }

    @objc private func backupChanged(_ control:UISwitch) {
        preferences.set(control.isOn,forKey:"SurveyBackup")
        if control.isOn {
            preferences.set(false,forKey:"DatabaseInMemory")
            applySettings?()
        }
    }

    private func choices(_ text:String, _ options:[String], handler:@escaping (Int)->Void) {
        let sheet = UIAlertController(title:text,message:nil,preferredStyle:.actionSheet)
        for (i,option) in options.enumerated() {
            sheet.addAction(UIAlertAction(title:option,style:.default) { _ in handler(i) })
        }
        sheet.addAction(UIAlertAction(title:localized("Cancel"),style:.cancel))
        anchor(sheet.popoverPresentationController)
        present(sheet,animated:true)
    }

    private func anchor(_ pop:UIPopoverPresentationController?) {
        pop?.sourceView = view
        pop?.sourceRect = CGRect(x:view.bounds.midX,y:view.bounds.midY,width:1,height:1)
    }

    override func tableView(_ tableView:UITableView,didSelectRowAt index:IndexPath) {
        tableView.deselectRow(at:index,animated:true)
        guard !working else { return }
        if index.section==0 {
            if index.row==0 {
                choices(localized("Apply a preset"),SurveyProfile.all.map{$0.name}) { i in
                    SurveyProfile.all[i].apply()
                    self.applySettings?()
                    self.tableView.reloadData()
                }
            } else if index.row==1 {
                let modes = [localized("Maximum"),localized("High"),localized("Low"),localized("Very low")]
                let limits = ["500","300","200","100"]
                choices(localized("Density · node limit"),zip(modes,limits).map{"\($0.0) · \($0.1)"}) { i in
                    self.preferences.set(i,forKey:"PointCloudDensity")
                    self.preferences.set(limits[i],forKey:"MemoryLimit")
                    self.applySettings?()
                    self.tableView.reloadData()
                }
            }
            return
        }
        if index.section==2 {
            let file = versions[index.row]
            choices(file.lastPathComponent,[localized("Restore as a new project")]) { _ in
                self.copyFile(file,restore:true)
            }
            return
        }
        let file = projects[index.row]
        if batch {
            if selected.contains(file) { selected.remove(file) } else { selected.insert(file) }
            tableView.reloadRows(at:[index],with:.none)
            return
        }
        choices(file.lastPathComponent,[localized("Open project"),localized("Back up now"),localized("Edit sampled cloud"),localized("Share survey report"),localized("Optimize and export")]) { i in
            switch i {
            case 0: self.dismiss(animated:true) { self.openFile?(file) }
            case 1: self.copyFile(file,restore:false)
            case 2: self.run([file],edit:true)
            case 3: self.run([file],edit:false,reportOnly:true)
            default: self.run([file],edit:false)
            }
        }
    }

    private func busy(_ value:Bool) {
        working = value
        isModalInPresentation = value
        navigationController?.isModalInPresentation = value
        navigationItem.rightBarButtonItem?.isEnabled = !value
        navigationItem.leftBarButtonItem?.title = value ? localized("Cancel") : localized("OK")
        tableView.isUserInteractionEnabled = !value
        if !value { navigationItem.prompt = nil }
    }

    private func copyFile(_ file:URL,restore:Bool) {
        busy(true)
        navigationItem.leftBarButtonItem?.isEnabled = false
        navigationItem.prompt = localized("Verifying snapshot…")
        SurveyStore.queue.async {
            let result = Result { try SurveyStore.snapshot(file,restore:restore) }
            DispatchQueue.main.async {
                self.navigationItem.leftBarButtonItem?.isEnabled = true
                self.busy(false)
                switch result {
                case .success(let url):
                    for prefix in ["SurveyAlerts/","SurveyMeasures/"] {
                        self.preferences.set(self.preferences.stringArray(forKey:prefix+file.lastPathComponent),forKey:prefix+url.lastPathComponent)
                    }
                    if restore {
                        self.dismiss(animated:true) { self.openFile?(url) }
                    } else {
                        self.versions = SurveyStore.versions()
                        self.tableView.reloadData()
                    }
                case .failure(let error): self.notice(error.localizedDescription)
                }
            }
        }
    }

    private func notice(_ text:String) {
        let alert = UIAlertController(title:title,message:text,preferredStyle:.alert)
        alert.addAction(UIAlertAction(title:localized("OK"),style:.default))
        present(alert,animated:true)
    }

    private func run(_ jobs:[URL],edit:Bool,reportOnly:Bool = false) {
        busy(true)
        cancelled = false
        let level = max(0,min(3,preferences.integer(forKey:"PointCloudDensity")))
        let cap = [400000,240000,120000,60000][level]
        let depth = preferences.float(forKey:"MaxDepth")
        let root = SurveyStore.root.appendingPathComponent(UUID().uuidString)
        var completed = [URL]()
        var errors = [String]()
        func next(_ i:Int) {
            guard i<jobs.count && !cancelled else {
                busy(false)
                selected.removeAll()
                batch = false
                navigationItem.rightBarButtonItem?.title = localized("Batch")
                tableView.reloadData()
                if completed.isEmpty { if !errors.isEmpty { notice(errors.joined(separator:"\n")) }; return }
                let share = UIActivityViewController(activityItems:completed,applicationActivities:nil)
                anchor(share.popoverPresentationController)
                if errors.isEmpty {
                    present(share,animated:true)
                } else {
                    let alert = UIAlertController(title:title,message:errors.joined(separator:"\n"),preferredStyle:.alert)
                    alert.addAction(UIAlertAction(title:localized("Share"),style:.default) { _ in self.present(share,animated:true) })
                    alert.addAction(UIAlertAction(title:localized("Cancel"),style:.cancel))
                    present(alert,animated:true)
                }
                return
            }
            let file = jobs[i]
            navigationItem.prompt = "\(i+1) / \(jobs.count) · \(file.lastPathComponent)"
            SurveyStore.queue.async {
                let directory = root.appendingPathComponent(String(i+1)+"-"+String(file.deletingPathExtension().lastPathComponent.prefix(36)))
                do {
                    try SurveyStore.files.createDirectory(at:directory,withIntermediateDirectories:true)
                    let report = try SurveyStore.report(file,into:directory)
                    var files = [report]
                    var count: Int32 = 0
                    if !reportOnly {
                        count = surveyExportNative(file.path,directory.path,Int32(cap),level<2 ? 2 : 4,depth)
                        guard count>=0 else { throw SurveyError(localized("Graph optimization or export failed")+" (\(count))") }
                        files.append(directory.appendingPathComponent("poses.csv"))
                        if count>0 { files.append(directory.appendingPathComponent("cloud.ply")) }
                    }
                    let raw = directory.appendingPathComponent("preview.bin")
                    defer { try? SurveyStore.files.removeItem(at:raw) }
                    let points: [SurveyPoint] = edit && count>0 ? try SurveyEditor.read(raw,Int(count)) : []
                    var outputs = [URL]()
                    for item in files {
                        let target = directory.appendingPathComponent(directory.lastPathComponent+"-"+item.lastPathComponent)
                        try SurveyStore.files.moveItem(at:item,to:target)
                        outputs.append(target)
                    }
                    let shared = outputs
                    let hasCloud = count>0
                    DispatchQueue.main.async {
                        if !reportOnly && !hasCloud { errors.append(file.lastPathComponent+" · "+localized("No depth cloud available")) }
                        if edit && !points.isEmpty && !self.cancelled {
                            self.busy(false)
                            let editor = SurveyEditor(points:points,project:file,directory:directory)
                            self.navigationController?.pushViewController(editor,animated:true)
                        } else {
                            completed.append(contentsOf:shared)
                            next(i+1)
                        }
                    }
                } catch {
                    DispatchQueue.main.async {
                        errors.append(file.lastPathComponent+" · "+error.localizedDescription)
                        next(i+1)
                    }
                }
            }
        }
        next(0)
    }
}
