# Copyright (c) 2010-2026, Mathieu Labbe - IntRoLab - Universite de Sherbrooke
# All rights reserved.
#
# Redistribution and use in source and binary forms, with or without
# modification, are permitted provided that the following conditions are met:
#     * Redistributions of source code must retain the above copyright
#       notice, this list of conditions and the following disclaimer.
#     * Redistributions in binary form must reproduce the above copyright
#       notice, this list of conditions and the following disclaimer in the
#       documentation and/or other materials provided with the distribution.
#     * Neither the name of the Universite de Sherbrooke nor the
#       names of its contributors may be used to endorse or promote products
#       derived from this software without specific prior written permission.
#
# THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
# ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
# WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
# DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY
# DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
# (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
# LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
# ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
# (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
# SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

"""RTAB-Map Survey Desk — Windows desktop companion."""
import json
import os
import queue
import re
import shutil
import sys
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PySide6.QtCore import Qt, QTimer, QSettings, QUrl, QProcess, QProcessEnvironment, QStandardPaths, QTranslator, QLibraryInfo
from PySide6.QtGui import QDesktopServices, QPixmap, QPainter
from PySide6.QtSvg import QSvgRenderer
from PySide6.QtWidgets import (QApplication,QMainWindow,QWidget,QHBoxLayout,QVBoxLayout,
    QLabel,QPushButton,QComboBox,QStackedWidget,QFileDialog,QListWidget,QMessageBox,
    QAbstractItemView,QSpinBox,QDoubleSpinBox,QLineEdit,QTextEdit,QCheckBox)
import survey as s
from cloudview import CloudView

HERE = Path(sys.executable if getattr(sys,"frozen",False) else __file__).resolve().parent


def row(*widgets):
    w = QWidget()
    layout = QHBoxLayout(w)
    layout.setContentsMargins(0,0,0,0)
    for item in widgets:
        if item is None:
            layout.addStretch()
        else:
            layout.addWidget(QLabel(item) if isinstance(item,str) else item)
    return w


def button(title,action,primary=False):
    b = QPushButton(title)
    b.setProperty("primary",primary)
    b.clicked.connect(lambda checked=False:action())
    return b


def number(low,high,default,step=1):
    n = QSpinBox() if isinstance(step,int) else QDoubleSpinBox()
    n.setRange(low,high)
    n.setSingleStep(step)
    n.setValue(default)
    return n


def combo(items):
    c = QComboBox()
    c.addItems(items)
    return c


def show_path(p):
    QDesktopServices.openUrl(QUrl.fromLocalFile(str(p)))


def label(text="",name=""):
    w = QLabel(text)
    w.setObjectName(name)
    w.setWordWrap(True)
    w.setTextFormat(Qt.PlainText)
    return w


class Desk(QMainWindow):
    def __init__(self, root=None):
        super().__init__()
        self.setWindowTitle("RTAB-Map  /  测绘工作台")
        self.resize(1160,770)
        self.root = Path(root or QStandardPaths.writableLocation(QStandardPaths.AppLocalDataLocation))
        self.root.mkdir(parents=True,exist_ok=True)
        self.cfg = QSettings(str(self.root/"desk.ini"), QSettings.IniFormat)
        self.pool = ThreadPoolExecutor(3)
        self.stop = threading.Event()
        self.pending = set()
        self.results = queue.SimpleQueue()
        self.projects = json.loads(self.cfg.value("projects","[]"))
        self.info = self.current = self.watch = self.proc = self.session = None
        self.last_frame = self.last_saved = self.last_warning = None
        self.last_time = self.next_backup = self.offset = 0
        self.events = {}
        self.pages = QStackedWidget()
        main = QWidget()
        self.setCentralWidget(main)
        h = QHBoxLayout(main)
        h.setContentsMargins(0,0,0,0)
        side = QWidget()
        side.setObjectName("side")
        side.setFixedWidth(186)
        nav = QVBoxLayout(side)
        nav.setContentsMargins(14,28,14,24)
        nav.addWidget(label("RTAB-Map","brand"))
        nav.addWidget(label("测绘工作台","subtitle"))
        nav.addSpacing(26)
        self.nav = []
        for i,title in enumerate(["项目与版本","采集监测","点云工具","批量任务"]):
            b = button(title,lambda i=i:self.switch(i))
            b.setCheckable(True)
            self.nav.append(b)
            nav.addWidget(b)
        nav.addStretch()
        nav.addWidget(button("打开数据目录",lambda:show_path(self.root)))
        nav.addWidget(label("本机存储  /  离线处理","subtitle"))
        h.addWidget(side)
        h.addWidget(self.pages,1)
        self.project_page()
        self.live_page()
        self.cloud_page()
        self.batch_page()
        self.switch(0)
        self.list.addItems([Path(p).name for p in self.projects])
        for i,p in enumerate(self.projects):
            self.list.item(i).setToolTip(p)
        if self.projects:
            self.list.setCurrentRow(0)
        self.timer = QTimer(self)
        self.timer.timeout.connect(self.tick)
        self.timer.start(250)
        self.last_poll = 0
        self.statusBar().showMessage("准备就绪")

    def switch(self,i):
        self.pages.setCurrentIndex(i)
        for k,b in enumerate(self.nav):
            b.setChecked(i==k)

    def page(self,name):
        w = QWidget()
        box = QVBoxLayout(w)
        box.setContentsMargins(22,20,28,16)
        box.setSpacing(12)
        box.addWidget(label(name,"title"))
        self.pages.addWidget(w)
        return box

    def run(self,key,work,done,failed=None):
        if key in self.pending:
            return False
        self.pending.add(key)
        def background():
            try:
                result = work()
            except Exception as ex:
                self.results.put((key,failed or self.problem,str(ex)))
            else:
                self.results.put((key,done,result))
        self.pool.submit(background)
        return True

    def problem(self,msg):
        QMessageBox.warning(self,"操作未完成",str(msg))

    def tick(self):
        while not self.results.empty():
            key,cb,value = self.results.get()
            self.pending.discard(key)
            try:
                cb(value)
            except Exception as ex:
                self.problem(ex)
        self.statusBar().showMessage("后台处理　"+" · ".join(sorted(self.pending)) if self.pending else "准备就绪")
        now = time.monotonic()
        if self.watch:
            try:
                self.read_live()
                self.read_odometry_log()
            except OSError as ex:
                self.log.append(str(ex))
        if self.watch and now-self.last_poll>=1:
            self.last_poll = now
            try:
                self.poll(now)
            except OSError as ex:
                self.log.append(str(ex))

    def closeEvent(self,e):
        if self.pending or (self.proc and self.proc.state()!=QProcess.NotRunning):
            self.problem("请等待后台任务结束，并先关闭从工作台启动的采集程序。批量任务可手动停止。")
            e.ignore()
            return
        self.pool.shutdown(wait=False)
        self.cfg.sync()
        e.accept()

    def project_page(self):
        box = self.page("项目与版本")
        self.list = QListWidget()
        self.list.setMaximumWidth(268)
        self.list.currentRowChanged.connect(self.selected)
        self.path = label("添加 RTAB-Map 数据库，查看轨迹和版本记录。","hint")
        self.path.setTextInteractionFlags(Qt.TextSelectableByMouse)
        self.picture = label()
        self.picture.setAlignment(Qt.AlignCenter)
        self.picture.setMinimumHeight(170)
        self.picture.setObjectName("preview")
        self.stats = label("","metric")
        self.detail = label()
        self.history = QComboBox()
        self.history.setMinimumWidth(200)
        self.history.setSizeAdjustPolicy(QComboBox.AdjustToMinimumContentsLengthWithIcon)
        right = QWidget()
        v = QVBoxLayout(right)
        v.addWidget(self.path)
        v.addWidget(self.picture,1)
        v.addWidget(self.stats)
        v.addWidget(self.detail)
        v.addWidget(label("历史版本","section"))
        v.addWidget(self.history)
        v.addWidget(row(button("立即备份",self.backup),button("恢复为新项目",self.restore),button("打开版本目录",self.open_versions),None))
        box.addWidget(row(button("添加数据库",self.add_projects,True),button("刷新",self.refresh),
                          button("移出列表",self.forget),None,button("生成测绘报告",self.make_report,True)))
        box.addWidget(row(self.list,right),1)
        box.addWidget(row(button("监测此数据库",lambda:self.choose_project_watch(self.current)),button("继续建图",lambda:self.launch(self.current) if self.current else None),
                          button("加入批量任务",self.enqueue_current),None))
        box.addWidget(label("恢复会创建独立副本。继续建图前请确认传感器配置，并在曾经扫描的位置完成重定位。","hint"))

    def add_projects(self):
        for p in QFileDialog.getOpenFileNames(self,"添加项目","","RTAB-Map (*.db)")[0]:
            self.add(p)

    def add(self,p):
        p = str(Path(p).resolve())
        if p not in self.projects:
            self.projects.append(p)
            self.list.addItem(Path(p).name)
            self.list.item(len(self.projects)-1).setToolTip(p)
            self.cfg.setValue("projects",json.dumps(self.projects))
        self.list.setCurrentRow(self.projects.index(p))

    def forget(self):
        i = self.list.currentRow()
        if i>=0:
            self.projects.pop(i)
            self.list.takeItem(i)
            self.cfg.setValue("projects",json.dumps(self.projects))
            self.selected(self.list.currentRow())

    def selected(self,i):
        self.current = Path(self.projects[i]) if 0<=i<len(self.projects) else None
        self.refresh()

    def refresh(self):
        p = self.current
        self.info = None
        self.history.clear()
        self.picture.clear()
        self.stats.clear()
        self.detail.clear()
        self.path.setText(str(p or "添加 RTAB-Map 数据库，查看轨迹和版本记录。"))
        if p:
            self.versions()
            self.run("读取 "+s.version_dir(self.root,p).name[:6],lambda:s.survey(p),self.display,
                     lambda err:self.detail.setText("无法读取项目　"+err) if self.current==p else None)

    def display(self,info):
        if self.current!=info["path"]:
            return
        self.info = info
        svg = s.drawing(info)
        if svg:
            pix = QPixmap(480,216)
            pix.fill(Qt.transparent)
            painter = QPainter(pix)
            QSvgRenderer(svg.encode()).render(painter)
            painter.end()
            self.picture.setPixmap(pix)
        else:
            self.picture.setText("尚无有效轨迹")
        self.stats.setText("{length:.2f} m　轨迹　　 {area:.2f} m²　面积　　 {loops}　全局回环".format(**info))
        self.detail.setText(("{basis}\n{total} 个节点　·　无效位姿 {missing}　·　{duration:.1f} s　·　"
                            "{modified}　·　").format(**info)+f"{info['size']/1048576:.1f} MiB")

    def versions(self):
        self.history.clear()
        if self.current:
            for p in sorted(s.version_dir(self.root,self.current).glob("*.db"),key=lambda f:f.stat().st_mtime,reverse=True):
                self.history.addItem(p.name+f"　{p.stat().st_size/1048576:.1f} MiB",str(p))

    def open_versions(self):
        if self.current:
            folder = s.version_dir(self.root,self.current)
            folder.mkdir(parents=True,exist_ok=True)
            show_path(folder)

    def backup(self):
        p = self.current
        if p:
            self.run("手动备份",lambda:s.snapshot(p,s.version_dir(self.root,p)),lambda _:self.versions())

    def restore(self):
        p = self.history.currentData()
        if p:
            self.run("恢复副本",lambda:s.snapshot(p,self.root/"restored","resume"),self.add)

    def records(self,path):
        return self.events.setdefault(str(path),json.loads(self.cfg.value("events/"+s.version_dir(self.root,path).name,"[]")))

    def measures(self,path):
        return json.loads(self.cfg.value("measures/"+s.version_dir(self.root,path).name,"[]"))

    def make_report(self):
        p = self.current
        if p:
            out = self.root/"reports"/s.stamp()
            measures,events = self.measures(p),list(self.records(p))
            self.run("生成报告",lambda:s.report(s.survey(p),out,measures,events),show_path)

    def live_page(self):
        box = self.page("采集监测")
        self.scene = combo(s.PROFILES.keys())
        self.memory = number(30,50000,500,50)
        self.speed = number(.05,100,.65,.05)
        self.ratio = number(1,99,25)
        self.minutes = number(1,120,5)
        self.auto = QCheckBox("自动备份")
        self.auto.setChecked(True)
        self.summary = label("","hint")
        self.scene.currentIndexChanged.connect(self.profile)
        self.profile()
        self.folder = QLineEdit(self.cfg.value("folder",str(self.root/"capture")))
        default_bin = HERE.parent if (HERE.parent/"RTABMap.exe").exists() else HERE/"engine"
        self.bin = QLineEdit(self.cfg.value("bin",str(default_bin)))
        self.log = QTextEdit()
        self.log.setReadOnly(True)
        self.log.document().setMaximumBlockCount(180)
        self.live = label("等待采集或选择数据库","metric")
        self.watching = label("","hint")
        self.watching.setTextInteractionFlags(Qt.TextSelectableByMouse)
        box.addWidget(row("场景预设",self.scene,"工作记忆上限",self.memory,"节点",None,button("导出预设",self.save_profile)))
        box.addWidget(self.summary)
        box.addWidget(row("采集目录",self.folder,button("选择目录",lambda:self.browse(self.folder))))
        box.addWidget(row("引擎目录",self.bin,button("选择目录",lambda:self.browse(self.bin))))
        box.addWidget(row("速度上限",self.speed,"m/s","匹配下限",self.ratio,"%",None,self.auto,self.minutes,"分钟"))
        box.addWidget(row(button("按预设启动建图",lambda:self.launch(None),True),button("监测现有数据库",self.choose_watch),
                          button("停止监测",self.unwatch),None))
        box.addWidget(self.watching)
        box.addWidget(self.live)
        box.addWidget(self.log,1)
        box.addWidget(label("启动后在主程序中新建数据库并开始采集。实时模式使用里程计内点率；兼容模式按已写入节点的共享视觉词估算，不能判定未写入帧的丢失。自动备份仅保留最近五份。","hint"))

    def profile(self):
        cell,linear,turn,reach,rate,speed = s.PROFILES[self.scene.currentText()]
        self.speed.setValue(speed)
        self.summary.setText(f"栅格 {cell:g} m　·　位移 {linear:g} m　·　转角 {turn:g} rad　·　量程 {reach:g} m　·　检测 {rate} Hz")

    def browse(self,edit):
        folder = QFileDialog.getExistingDirectory(self,"选择目录",edit.text())
        if folder:
            edit.setText(folder)

    def params(self):
        return s.parameters(self.scene.currentText(),self.memory.value(),self.folder.text())

    def save_profile(self):
        p = self.root/("preset-"+s.stamp()+".ini")
        cfg = QSettings(str(p),QSettings.IniFormat)
        for k,v in self.params().items():
            cfg.setValue("Core/"+k,str(v))
        cfg.sync()
        show_path(self.root)

    def binary(self,name):
        self.cfg.setValue("bin",self.bin.text())
        exe = name+(".exe" if os.name=="nt" else "")
        for folder in (Path(self.bin.text()),Path(self.bin.text())/"bin",HERE):
            if (folder/exe).is_file():
                return folder/exe
        if shutil.which(exe):
            return Path(shutil.which(exe))
        raise FileNotFoundError("请在采集监测页选择包含 "+exe+" 的引擎目录")

    def launch(self,path):
        if self.proc and self.proc.state()!=QProcess.NotRunning:
            return self.problem("已有采集进程")
        try:
            engine = self.binary("rtabmap")
            folder = Path(self.folder.text()).resolve()
            folder.mkdir(exist_ok=True,parents=True)
            self.cfg.setValue("folder",str(folder))
            if path and not path.is_file():
                raise ValueError("找不到所选项目")
        except Exception as ex:
            return self.problem(ex)
        args = []
        for k,v in self.params().items():
            args.extend(["--"+k,str(v)])
        if path:
            args.append(str(path))
        self.session = self.root/("live-"+s.stamp()+".csv")
        self.offset = 0
        proc = QProcess(self)
        env = QProcessEnvironment()
        for key,value in s.engine_environment().items():
            env.insert(key,value)
        env.insert("RTABMAP_SURVEY_LOG",str(self.session))
        proc.setProcessEnvironment(env)
        proc.setStandardOutputFile(QProcess.nullDevice())
        proc.setStandardErrorFile(QProcess.nullDevice())
        proc.errorOccurred.connect(lambda _:self.log.append("引擎异常　"+proc.errorString()))
        proc.finished.connect(lambda *args:self.log.append("采集进程已退出，请检查保存路径并添加最终数据库。"))
        self.proc = proc
        with s.external_libraries():
            proc.start(str(engine),args)
        self.monitor(path or folder/"rtabmap.tmp.db")
        self.log.append("已提交预设。请在主程序确认参数及工作目录。")
        self.log.append("官方引擎如需实时跟踪告警，请将日志设为 File 和 INFO，使用 F2M 里程计。")

    def choose_watch(self):
        path = QFileDialog.getOpenFileName(self,"监测数据库","","数据库 (*.db)")[0]
        if path:
            self.choose_project_watch(Path(path))

    def choose_project_watch(self,path):
        self.session = None
        self.monitor(path)

    def monitor(self,path):
        if path:
            self.switch(1)
            self.watch = Path(path).resolve()
            self.logger = self.watch.parent/"LogRtabmap.txt"
            self.log_offset = self.logger.stat().st_size if self.logger.exists() else 0
            self.node_speed = None
            self.live.setStyleSheet("")
            self.next_backup = self.last_time = 0
            self.last_frame = self.last_saved = self.last_warning = None
            self.watching.setText("监测中　"+str(path))
            self.live.setText("等待有效的采集数据")

    def unwatch(self):
        self.watch = self.session = None
        self.live.setText("监测已停止")
        self.live.setStyleSheet("")
        self.watching.clear()

    def read_odometry_log(self):
        # Official F2M builds can publish inliers and tracking loss at Info level.
        if (self.session and self.session.exists()) or not self.logger.exists():
            return
        size = self.logger.stat().st_size
        if size < self.log_offset:
            self.log_offset = 0
        if size==self.log_offset:
            return
        with self.logger.open("rb") as f:
            f.seek(max(self.log_offset,size-512000))
            data = f.read()
            end = data.rfind(b"\n")+1
            self.log_offset = f.tell()-len(data)+end
        for match in re.finditer(rb"Odom update time = [^\n]*?lost=(true|false)[^\n]*?inliers=(\d+)(?:/(\d+))?",data[:end]):
            lost,hits,total = match.groups()
            ratio = int(hits)/int(total) if total and int(total) else None
            self.last_time = time.monotonic()
            status = s.quality(lost==b"true",ratio,self.node_speed,self.speed.value(),self.ratio.value()/100)
            self.signal("里程计日志",ratio,self.node_speed,status)

    def read_live(self):
        if not self.session or not self.session.exists() or not self.watch:
            return
        with self.session.open("rb") as f:
            f.seek(self.offset)
            buf = f.read(256000)
        end = buf.rfind(b"\n")+1
        if not end:
            return
        self.offset += end
        for line in buf[:end].splitlines():
            try:
                lost,ratio,speed = map(float,line.split(b","))
            except ValueError:
                continue
            ratio = ratio if ratio>=0 else None
            speed = speed if speed>=0 else None
            self.last_time = time.monotonic()
            self.signal("实时",ratio,speed,s.quality(lost,ratio,speed,self.speed.value(),self.ratio.value()/100))

    def signal(self,source,ratio,speed,status):
        r = "—" if ratio is None else f"{ratio:.0%}"
        v = "—" if speed is None else f"{speed:.2f} m/s"
        self.live.setText(f"{source}　{status}　·　匹配 {r}　·　速度 {v}")
        alert = status.startswith(("跟踪丢失","匹配重叠","移动过快"))
        self.live.setStyleSheet("color:#aa4219;background:#fff1e7" if alert else "")
        if status!=self.last_warning and alert:
            text = time.strftime("%H:%M:%S")+"　"+self.live.text()
            self.log.append(text)
            events = self.records(self.watch)
            events.append(text)
            del events[:-50]
            self.cfg.setValue("events/"+s.version_dir(self.root,self.watch).name,json.dumps(events))
        self.last_warning = status

    def poll(self,now):
        p = self.watch
        if self.last_time and now-self.last_time>3:
            self.live.setText("实时数据中断，请检查采集状态")
        if not p.exists():
            return
        if p not in map(Path,self.projects):
            self.add(p)
        if now-self.last_time>3 or not (self.session and self.session.exists()):
            low,high = self.ratio.value()/100,self.speed.value()
            def accept(result):
                if self.watch==p and result and result[0]!=self.last_frame:
                    self.last_frame = result[0]
                    self.node_speed = result[2]
                    if time.monotonic()-self.last_time<=3:
                        return
                    self.signal(f"数据库节点 {result[0]}",*result[1:])
            self.run("监测",lambda:s.frame(p,low,high),accept,lambda err:self.live.setText("等待数据库　"+err))
        if self.auto.isChecked() and now>=self.next_backup and "自动备份" not in self.pending:
            st = p.stat()
            key = (st.st_mtime_ns,st.st_size)
            wal = Path(str(p)+"-wal")
            if wal.exists():
                key += (wal.stat().st_mtime_ns,)
            if key==self.last_saved:
                return
            self.next_backup = now+15
            def done(dest):
                self.log.append("已校验备份　"+dest.name)
                self.versions()
                if self.watch==p:
                    self.next_backup = time.monotonic()+60*self.minutes.value()
                    self.last_saved = key
            self.run("自动备份",lambda:s.snapshot(p,s.version_dir(self.root,p),"auto"),done,
                     lambda err:self.log.append("备份稍后重试　"+err))


    def cloud_page(self):
        box = self.page("点云工具")
        self.view = CloudView()
        self.budget = number(128,8192,1024,128)
        self.lod = combo(["6 万","18 万","60 万","150 万"])
        self.lod.setCurrentIndex(1)
        self.lod.currentIndexChanged.connect(self.density)
        self.mode = combo(["旋转","框选保留","框选删除","距离","面积"])
        self.mode.currentTextChanged.connect(self.select_mode)
        self.tol = number(.01,2,.05,.01)
        self.radius = number(.01,10,.12,.01)
        self.k = number(1,100,4)
        self.cloud_status = label("左键旋转，右键平移，滚轮缩放。框选会贯穿所有深度。","hint")
        self.view.changed.connect(self.cloud_status.setText)
        self.view.measured.connect(self.measure)
        self.owner = label("","hint")
        self.result = label("","section")
        box.addWidget(row(button("打开 PLY",self.open_cloud,True),"预览",self.lod,"预算 MiB",self.budget,None,
                          button("俯视复位",self.view.reset_camera),button("另存 PLY",self.save_cloud)))
        box.addWidget(row("操作",self.mode,button("完成面积",self.view.finish),button("清除选点",self.clear_points),
                          None,button("撤销",self.undo),button("恢复原始点云",self.reset_cloud)))
        box.addWidget(self.view,1)
        box.addWidget(self.cloud_status)
        box.addWidget(row("半径 m",self.radius,"近邻",self.k,button("去噪",lambda:self.filter(False)),None,
                          "容差 m",self.tol,button("识别地面",lambda:self.filter(True)),button("移除地面",self.remove_ground)))
        box.addWidget(self.owner)
        box.addWidget(self.result)

    def density(self,i):
        self.view.limit = [60000,180000,600000,1500000][i]
        self.view.invalidate()

    def clear_points(self):
        self.view.samples = []
        self.view.update()

    def select_mode(self,m):
        self.view.mode = m
        self.clear_points()
        self.cloud_status.setText({"距离":"左键依次点击两个可见点，自动记录三维距离",
            "面积":"左键按边界顺序选点，完成后计算 XY 平面投影面积",
            "旋转":"左键旋转，右键平移，滚轮缩放"}.get(m,"拖动选框，操作贯穿可见范围内的全部深度"))

    def open_cloud(self,path=None,owner=None):
        p = path or QFileDialog.getOpenFileName(self,"打开点云","","PLY (*.ply)")[0]
        if not p:
            return
        self.switch(2)
        budget = self.budget.value()
        project = owner or self.current
        def done(data):
            self.view.load(p,data)
            self.bound = project
            self.owner.setText("测量写入项目报告　"+str(project) if project else "未关联项目，本次测量仅显示在下方")
            self.result.setText(Path(p).name)
            self.mode.setCurrentIndex(0)
        self.run("加载点云",lambda:s.read_cloud(p,budget),done)

    def measure(self,text):
        self.result.setText(text)
        if self.bound:
            values = self.measures(self.bound)+[text]
            self.cfg.setValue("measures/"+s.version_dir(self.root,self.bound).name,json.dumps(values))
            self.cfg.sync()

    def save_cloud(self):
        v = self.view
        if v.points is None:
            return
        dest = QFileDialog.getSaveFileName(self,"另存为新文件",str(v.path.with_name(v.path.stem+"-edit.ply")),"PLY (*.ply)")[0]
        if dest:
            if Path(dest).exists():
                return self.problem("请使用新文件名，已有文件不会被覆盖")
            pts,colors,mask = v.points,v.colors,v.active
            self.run("保存点云",lambda:s.write_cloud(dest,pts[mask],colors[mask] if colors is not None else None),
                     lambda out:self.result.setText("已保存　"+str(out)))

    def filter(self,ground):
        v = self.view
        if v.points is None:
            return
        pts,mask = v.points,v.active
        tol,r,k = self.tol.value(),self.radius.value(),self.k.value()
        def work():
            selection = mask.copy()
            selection[mask] = s.floor_mask(pts[mask],tol) if ground else s.denoise(pts[mask],r,k)
            return selection
        def done(selection):
            if pts is not v.points or mask is not v.active:
                return self.result.setText("点云已改变，请重新执行")
            if ground:
                v.ground = selection
                self.result.setText(f"绿色为候选地面，共 {selection.sum():,} 点，请检查后再移除")
                v.invalidate()
            else:
                v.edit(selection)
        self.run("点云处理",work,done)

    def undo(self):
        if self.view.previous is not None:
            self.view.edit(self.view.previous)

    def reset_cloud(self):
        if self.view.points is not None:
            self.view.edit(s.np.ones(len(self.view.points),bool))

    def remove_ground(self):
        if self.view.ground is not None:
            self.view.edit(self.view.active & ~self.view.ground)

    def batch_page(self):
        box = self.page("批量任务")
        self.jobs = QListWidget()
        self.jobs.setSelectionMode(QAbstractItemView.ExtendedSelection)
        self.sources = []
        self.target = QLineEdit(str(self.root/"exports"))
        self.voxel = number(.01,1,.04,.01)
        self.type = combo(["RGB-D 点云","激光点云","仅轨迹"])
        self.progress = label("串行后台处理。每个项目均在独立快照上执行全局优化，原始数据库保持不变。","hint")
        box.addWidget(row(button("添加数据库",self.add_jobs),button("移除选中",self.drop_jobs),None,
                          self.type,"体素 m",self.voxel))
        box.addWidget(row("输出位置",self.target,button("选择目录",lambda:self.browse(self.target))))
        box.addWidget(self.jobs,1)
        box.addWidget(self.progress)
        box.addWidget(row(button("开始优化与导出",self.start_batch,True),button("停止",self.stop.set),
                          None,button("编辑选中点云",self.edit_job),button("打开结果目录",self.open_output)))
        self.outputs = {}

    def open_output(self):
        p = self.outputs.get(self.jobs.currentRow(),Path(self.target.text()))
        if p.exists():
            show_path(p)

    def edit_job(self):
        i = self.jobs.currentRow()
        if i in self.outputs:
            path = next(self.outputs[i].glob("*.ply"),None)
            if path:
                self.add(self.sources[i])
                return self.open_cloud(path,self.sources[i])
        self.problem("请先选择已完成的点云任务")

    def drop_jobs(self):
        if "批量导出" not in self.pending:
            for idx in sorted([m.row() for m in self.jobs.selectedIndexes()],reverse=True):
                self.jobs.takeItem(idx)
                self.sources.pop(idx)
                self.outputs = {(k-1 if k>idx else k):v for k,v in self.outputs.items() if k!=idx}

    def enqueue_current(self):
        if self.current:
            self.enqueue(self.current)
            self.switch(3)

    def enqueue(self,p):
        p = Path(p).resolve()
        if p not in self.sources and "批量导出" not in self.pending:
            self.sources.append(p)
            self.jobs.addItem("待处理　"+str(p))

    def add_jobs(self):
        for path in QFileDialog.getOpenFileNames(self,"添加任务","","数据库 (*.db)")[0]:
            self.enqueue(path)

    def start_batch(self):
        if not self.sources or "批量导出" in self.pending:
            return
        try:
            engine = self.binary("rtabmap-export")
        except Exception as e:
            return self.problem(e)
        self.stop.clear()
        self.outputs.clear()
        paths = self.sources.copy()
        out,voxel,mode = Path(self.target.text()),self.voxel.value(),self.type.currentText()
        for i,p in enumerate(paths):
            self.jobs.item(i).setText("等待　"+str(p))
        def work():
            for i,p in enumerate(paths):
                if self.stop.is_set():
                    break
                def post(text,dest=None,i=i):
                    self.results.put(("",self.task_result,(i,text,dest)))
                try:
                    dest = s.export_job(engine,p,out,voxel,mode,self.stop,post)
                    post("已完成",dest)
                except Exception as e:
                    post("未完成　"+str(e))
            return self.stop.is_set()
        def complete(stopped):
            self.progress.setText(("已停止" if stopped else "队列结束")+f"　成功 {len(self.outputs)} / {len(paths)}　选择任务查看结果")
        self.progress.setText("正在后台处理，切换页面不会中断任务")
        self.run("批量导出",work,complete)

    def task_result(self,result):
        i,text,dest = result
        if dest:
            self.outputs[i] = dest
        item = self.jobs.item(i)
        item.setText(text+"　"+str(self.sources[i]))
        item.setToolTip(item.text())


STYLE = """
QWidget {font:10pt 'Microsoft YaHei UI';color:#20384a}
QMainWindow,QStackedWidget {background:#f2f6f8}
#side {background:#102b3b}
#side QPushButton {background:#183b4c;color:#ddedef;text-align:left;padding:12px;border:none}
#side QPushButton:checked,#side QPushButton:hover {background:#137e76;color:white}
#brand {color:white;font:bold 16pt 'Segoe UI'}
#subtitle {color:#9ec5cb}
#title {font:bold 18pt 'Microsoft YaHei UI';color:#15354a}
#section {font-weight:bold;color:#126d68}
#hint {color:#4d6678}
#preview,#metric {background:#e1efef;border-radius:8px;padding:8px}
#metric {font:bold 11pt 'Microsoft YaHei UI';color:#096861}
QListWidget,QLineEdit,QComboBox,QSpinBox,QDoubleSpinBox,QTextEdit {
 background:white;border:1px solid #d0dfe5;border-radius:5px;padding:6px;selection-background-color:#19796e}
QListWidget::item {padding:10px}
QListWidget::item:selected {background:#cfebe8;color:#0f514d}
QPushButton {padding:8px 12px;border:1px solid #c6d6df;border-radius:5px;background:white}
QPushButton:hover {background:#dcefee}
QPushButton[primary=true] {color:white;background:#09796e;border-color:#09796e}
QPushButton[primary=true]:hover {background:#085e55}
QStatusBar {background:#e5eef1}
"""


def application():
    app = QApplication(sys.argv)
    app.setApplicationName("RTAB-Map SurveyDesk")
    translator = QTranslator(app)
    if translator.load("qtbase_zh_CN", QLibraryInfo.path(QLibraryInfo.TranslationsPath)):
        app.installTranslator(translator)
    app.setStyle("Fusion")
    app.setStyleSheet(STYLE)
    return app


if __name__=="__main__":
    app = application()
    if len(sys.argv)==3 and sys.argv[1]=="--verify":
        from smoke import verify
        sys.exit(verify(app,Desk,Path(sys.argv[2])))
    ui = Desk()
    ui.show()
    for arg in sys.argv[1:]:
        file = Path(arg)
        if file.is_file() and file.suffix.lower()==".db":
            ui.add(file)
        elif file.is_file() and file.suffix.lower()==".ply":
            ui.open_cloud(file)
    if len(sys.argv)==3 and sys.argv[1]=="--monitor" and Path(sys.argv[2]).suffix.lower()==".db":
        ui.monitor(Path(sys.argv[2]))
    sys.exit(app.exec())
