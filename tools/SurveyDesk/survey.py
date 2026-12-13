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

"""Local survey data, snapshots and exports. Source databases are opened read-only."""
import csv
import hashlib
import html
import math
import os
import shutil
import sqlite3
import struct
import subprocess
import tempfile
import time
import uuid
import zlib
from contextlib import closing, contextmanager
import sys
import threading
from datetime import datetime
from pathlib import Path

import numpy as np
from scipy.spatial import ConvexHull, QhullError, cKDTree



# Grid size, keyframe displacement and turn, max range, rate, warning speed.
PROFILES = {
    "室内精细": (.025, .06, .08, 5, 3, .65),
    "室外道路": (.10, .30, .15, 25, 2, 2.5),
    "建筑立面": (.04, .12, .08, 15, 3, 1.0),
    "楼梯与转角": (.025, .04, .05, 4, 5, .45),
    "大空间": (.08, .20, .12, 18, 2, 1.6),
}


def parameters(scene, limit, folder):
    cell, linear, turn, reach, rate, _ = PROFILES[scene]
    return {"Grid/CellSize": cell, "Grid/RangeMax": reach, "RGBD/LinearUpdate": linear,
            "RGBD/AngularUpdate": turn, "Rtabmap/DetectionRate": rate,
            "Rtabmap/MemoryThr": limit, "Rtabmap/WorkingDirectory": str(folder),
            "DbSqlite3/InMemory": "false", "DbSqlite3/JournalMode": 0,
            "DbSqlite3/Synchronous": 2, "Mem/IncrementalMemory": "true"}


def connect(path):
    db = sqlite3.connect(Path(path).resolve().as_uri() + "?mode=ro", uri=True, timeout=2)
    db.execute("PRAGMA query_only=ON")
    db.execute("PRAGMA trusted_schema=OFF")
    return db


def version_dir(root, path):
    key = hashlib.sha256(os.path.normcase(str(Path(path).resolve())).encode()).hexdigest()[:20]
    return Path(root) / "versions" / key


def stamp():
    return datetime.now().strftime("%Y%m%d-%H%M%S-") + uuid.uuid4().hex[:6]


def snapshot(source, folder, prefix="manual", keep=5, cancel=None):
    folder = Path(folder)
    folder.mkdir(parents=True, exist_ok=True)
    dest = folder / (prefix + "-" + stamp() + ".db")
    part = dest.with_suffix(".part")
    started = time.monotonic()

    def progress(status, left, total):
        if (cancel and cancel.is_set()) or time.monotonic() - started > 600:
            raise RuntimeError("快照已取消或超时")
        if status in (sqlite3.SQLITE_BUSY, sqlite3.SQLITE_LOCKED) and time.monotonic()-started > 10:
            raise RuntimeError("数据库正忙，请稍后再试")

    try:
        with closing(connect(source)) as src, closing(sqlite3.connect(part)) as out:
            src.backup(out, pages=256, progress=progress, sleep=.05)
            if out.execute("PRAGMA quick_check(1)").fetchone() != ("ok",):
                raise ValueError("快照校验失败")
            out.execute("SELECT version FROM Admin").fetchone()
            if not out.execute("SELECT 1 FROM Node LIMIT 1").fetchone():
                raise ValueError("尚无已写入的节点")
        part.replace(dest)
        if prefix == "auto":
            for old in sorted(folder.glob("auto-*.db"), key=lambda p:p.stat().st_mtime_ns, reverse=True)[keep:]:
                old.unlink()
        return dest
    finally:
        part.unlink(missing_ok=True)


def xyz(blob):
    if blob and len(blob) == 48:
        pose = struct.unpack("<12f", blob)
        if all(map(math.isfinite, pose)) and any(pose[:3]):
            return pose[3::4]


def quality(lost, ratio, speed, maximum, minimum):
    if lost:
        return "跟踪丢失，返回上一个清晰位置"
    warnings = []
    if ratio is not None and ratio < minimum:
        warnings.append("匹配重叠偏低，增加视野重叠")
    if speed is not None and speed > maximum:
        warnings.append("移动过快，请减速")
    return " · ".join(warnings) or ("跟踪正常" if ratio is not None else "未发现超速，匹配数据不足")


def frame(db, minimum=.25, maximum=1.0):
    """Fallback for unmodified builds. Never infer live tracking loss from silence."""
    with closing(connect(db)) as c:
        rows = c.execute("SELECT id,map_id,stamp,pose FROM Node ORDER BY id DESC LIMIT 2").fetchall()
        if not rows:
            return None
        node, group, now, blob = rows[0]
        a = xyz(blob)
        ratio = speed = None
        if len(rows) == 2 and group == rows[1][1]:
            prev, _, then, old = rows[1]
            b = xyz(old)
            if a and b and now and then and now > then:
                speed = math.dist(a, b)/(now-then)
            table = c.execute("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('Feature','Map_Node_Word')").fetchone()
            if table:
                def words(i):
                    return {r[0] for r in c.execute("SELECT word_id FROM "+table[0]+" WHERE node_id=? AND word_id>0", (i,))}
                u, v = words(node), words(prev)
                if u and v:
                    ratio = len(u & v)/min(len(u),len(v))
        return node, ratio, speed, quality(not a,ratio,speed,maximum,minimum)


def area(points):
    if len(points) < 3:
        return 0.
    x,y = np.asarray(points, dtype=float)[:,:2].T
    x,y = x-x[0],y-y[0]
    return abs(float(x @ np.roll(y,1) - y @ np.roll(x,1)))/2


def survey(path):
    path = Path(path)
    with closing(connect(path)) as c:
        c.execute("BEGIN")
        version = c.execute("SELECT version FROM Admin LIMIT 1").fetchone()[0]
        loops = c.execute("SELECT count(*) FROM Link WHERE type=1 AND from_id<to_id").fetchone()[0]
        rows = c.execute("SELECT id,map_id,stamp,pose FROM Node WHERE id>0 ORDER BY id")
        tracks, missing, total, length, duration = [],0,0,0.,0.
        last = None
        for node, group, t, blob in rows:
            total += 1
            pos = xyz(blob)
            if pos is None:
                missing += 1
                last = None
                continue
            if not last or group != last[0]:
                tracks.append([])
            else:
                length += math.dist(pos,last[1])
                if t and last[2] and t>last[2]:
                    duration += t-last[2]
            tracks[-1].append((node,t,*pos))
            last = group,pos,t
        extent = 0.
        for track in tracks:
            if len(track)>2:
                try:
                    extent += ConvexHull([p[2:4] for p in track]).volume
                except QhullError:
                    pass
        basis = "各段轨迹凸包之和，仅估算范围，可能重复"
        try:
            data, res = c.execute("SELECT opt_map,opt_map_resolution FROM Admin").fetchone()
            if data and res and res>0:
                h,w,typ = struct.unpack("<iii", data[-12:])
                if 0<h*w<=64000000 and typ in (0,1):
                    buf = zlib.decompressobj().decompress(data[:-12],h*w+1)
                    if len(buf)==h*w:
                        extent = buf.count(b"\x00")*res*res
                        basis = "已保存二维栅格的空闲面积"
        except (sqlite3.OperationalError,struct.error,zlib.error):
            pass
    return dict(path=path,version=version,tracks=tracks,loops=loops,total=total,missing=missing,
                length=length,duration=duration,area=extent,basis=basis,size=path.stat().st_size,
                modified=datetime.fromtimestamp(path.stat().st_mtime).strftime("%Y-%m-%d %H:%M:%S"))


def drawing(info):
    lines = [t[::max(1,len(t)//2500)] + [t[-1]] for t in info['tracks']]
    pts = np.array([p[2:4] for t in lines for p in t])
    if not len(pts):
        return ""
    mid = (pts.min(0)+pts.max(0))/2
    scale = min(540/max(np.ptp(pts[:,0]),.01),230/max(np.ptp(pts[:,1]),.01))
    paths = []
    for t in lines:
        coords = [(300+(p[2]-mid[0])*scale,135-(p[3]-mid[1])*scale) for p in t]
        points = " ".join(f"{x:.2f},{y:.2f}" for x,y in coords)
        paths.append(f'<polyline points="{points}" fill="none" stroke="#008878" stroke-width="3"/>')
        for (x,y),color in zip((coords[0],coords[-1]),("#22487d","#ed8741")):
            paths.append(f'<circle cx="{x}" cy="{y}" r="5" fill="{color}"/>')
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 270">'+"".join(paths)+"</svg>"


def report(info, output, measures, events):
    output = Path(output)
    output.mkdir(parents=True,exist_ok=True)
    name = html.escape(info["path"].name)
    with (output/"trajectory.csv").open("w", encoding="utf-8-sig",newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["segment","id","stamp","x_m","y_m","z_m"])
        for i,track in enumerate(info["tracks"]):
            writer.writerows((i,*p) for p in track)
    items = "".join("<li>"+html.escape(m)+"</li>" for m in measures) or "无关联测量"
    alerts = "".join("<li>"+html.escape(m)+"</li>" for m in events[-50:]) or "未记录实时告警"
    body = f"""<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>{name} · 测绘报告</title>
<style>body{{font:16px/1.7 'Microsoft YaHei',sans-serif;max-width:880px;margin:3em auto;color:#19324a;padding:0 20px}}
h2,b{{color:#007666}}svg{{width:100%;max-height:330px;background:#f0f7f7}}small{{color:#546575}}</style>
<small>RTAB-Map　/　测绘报告　·　{datetime.now():%Y-%m-%d %H:%M}</small><h1>{name}</h1>
<b>轨迹 {info['length']:.2f} m　 ·　面积 {info['area']:.2f} m²　 ·　采集跨度 {info['duration']:.1f} s</b>
<p>{info['basis']}。轨迹按原始节点位姿分段计算，未跨段连线。</p>{drawing(info)}
<p>蓝色为起点，橙色为终点。<a href="trajectory.csv">下载原始轨迹 CSV</a></p>
<h2>建图质量</h2>节点 {info['total']}　无有效位姿 {info['missing']}　全局回环 {info['loops']}　轨迹段 {len(info['tracks'])}
<p>无效位姿数不等于跟踪丢失帧数。下列告警仅包括工作台实际监测到的事件，最多显示最近 50 条。</p>
<ul>{alerts}</ul><h2>测量结果</h2><ul>{items}</ul>
<small>数据库版本 {html.escape(str(info['version']))}　·　{info['modified']}　·　{info['size']/1048576:.2f} MiB</small></html>"""
    (output/"report.html").write_text(body,encoding="utf8")
    return output/"report.html"


def read_cloud(path, budget):
    """Read a vertex-first scalar PLY. Skip faces and camera metadata."""
    formats = {"float":"f4","double":"f8","uchar":"u1","char":"i1","ushort":"u2","short":"i2",
               "uint":"u4","int":"i4","float32":"f4","float64":"f8","uint8":"u1","int8":"i1",
               "uint16":"u2","int16":"i2","uint32":"u4","int32":"i4"}
    with Path(path).open("rb") as f:
        if f.readline(20).strip()!=b"ply":
            raise ValueError("不是 PLY 文件")
        count, encoding, current, props = 0,None,None,[]
        for _ in range(1000):
            line = f.readline(4096).decode("ascii","replace").split()
            if not line:
                raise ValueError("PLY 文件头不完整")
            if line[0]=="end_header":
                break
            if line[0]=="format":
                encoding = line[1]
            elif line[0]=="element":
                if not current and line[1]!="vertex":
                    raise ValueError("请使用顶点数据在前的 PLY")
                current = line[1]
                if current=="vertex":
                    count = int(line[2])
            elif line[0]=="property" and current=="vertex":
                if line[1] not in formats:
                    raise ValueError("仅支持标量顶点属性")
                props.append((line[2],formats[line[1]]))
        else:
            raise ValueError("PLY 文件头过长")
        dtype = np.dtype(props)
        if not all(k in dtype.names for k in "xyz") or count<=0:
            raise ValueError("找不到有效的 XYZ 顶点")
        if count*(120+dtype.itemsize)>budget*1048576:
            raise ValueError("预计处理内存超出预算，请提高预算或增大导出体素")
        if encoding=="ascii":
            a = np.loadtxt(f,dtype=dtype,max_rows=count,ndmin=1)
        elif encoding in ("binary_little_endian","binary_big_endian"):
            if count*dtype.itemsize>os.fstat(f.fileno()).st_size-f.tell():
                raise ValueError("点云文件不完整")
            a = np.fromfile(f,dtype=dtype.newbyteorder("<" if "little" in encoding else ">"),count=count)
        else:
            raise ValueError("不支持的 PLY 编码")
    if len(a)!=count:
        raise ValueError("顶点数量与文件头不符")
    points = np.column_stack([a[k] for k in "xyz"]).astype("f4")
    if not np.isfinite(points).all():
        raise ValueError("点云包含无效坐标")
    colors = None
    if all(k in dtype.names for k in ("red","green","blue")):
        colors = np.column_stack([a[k] for k in ("red","green","blue")]).astype("u1")
    return points,colors


def write_cloud(dest, points, colors):
    spec = [(k,"<f4") for k in "xyz"]
    if colors is not None:
        spec += [(k,"u1") for k in ("red","green","blue")]
    out = np.empty(len(points),dtype=spec)
    for name, values in zip("xyz",points.T):
        out[name] = values
    if colors is not None:
        for name,values in zip(("red","green","blue"),colors.T):
            out[name] = values
    header = ["ply","format binary_little_endian 1.0","element vertex "+str(len(points))]
    header += ["property "+("uchar" if typ=="u1" else "float")+" "+key for key,typ in spec]
    with Path(dest).open("xb") as f:
        f.write(("\n".join(header)+"\nend_header\n").encode("ascii"))
        out.tofile(f)
    return dest


def denoise(points, radius, neighbors):
    tree = cKDTree(points)
    return tree.query_ball_point(points,radius,return_length=True)>neighbors


def floor_mask(points,tolerance):
    # Fit a near-horizontal plane from the lower part of a Z-up scene.
    rng = np.random.default_rng(83)
    sample = points[rng.choice(len(points),min(len(points),12000),replace=False)].astype(float)
    low = sample[sample[:,2]<=np.quantile(sample[:,2],.40)]
    best, plane = 0,None
    if len(low)>=3:
        for _ in range(100):
            a,b,c = low[rng.choice(len(low),3,replace=False)]
            n = np.cross(b-a,c-a)
            if abs(n[2])<1e-9 or abs(n[2])<.94*np.linalg.norm(n):
                continue
            n /= np.linalg.norm(n)
            d = a@n
            count = np.count_nonzero(abs(sample@n-d)<=tolerance)
            if count>best:
                best,plane = count,(n,d)
    if best<max(3,.05*len(sample)):
        raise ValueError("未找到稳定的近水平地面，请检查 Z 轴和容差")
    return abs(points@plane[0]-plane[1])<=tolerance


_launch_lock = threading.Lock()


@contextmanager
def external_libraries():
    # PyInstaller's DLL search directory must not leak into a different Qt build.
    with _launch_lock:
        if os.name != "nt" or not getattr(sys,"frozen",False):
            yield
            return
        import ctypes
        set_dir = ctypes.windll.kernel32.SetDllDirectoryW
        set_dir(None)
        try:
            yield
        finally:
            set_dir(sys._MEIPASS)


def engine_environment():
    env = os.environ.copy()
    for name in ("QT_PLUGIN_PATH", "QT_QPA_PLATFORM_PLUGIN_PATH", "QML2_IMPORT_PATH"):
        env.pop(name, None)
    if os.name == "nt":
        # Some official builds link Kinect20 against the VS 2012 runtime.
        # Use an installed runtime only for the child, never change system PATH.
        office = Path(env.get("ProgramFiles", "C:/Program Files"))/"Microsoft Office/root/vfs/System"
        if all((office/f).is_file() for f in ("msvcr110.dll","msvcp110.dll")):
            env["PATH"] += os.pathsep + str(office)
    return env


def export_job(engine, path, output, voxel, mode, cancel, notify):
    """Run global optimization on a snapshot. Never let the CLI write the input."""
    result = Path(output)/(Path(path).stem+"-"+stamp())
    result.mkdir(parents=True)
    with tempfile.TemporaryDirectory(prefix="rtab-") as tmp:
        notify("校验数据库副本")
        src = snapshot(path,tmp,cancel=cancel)
        args = [str(engine),"--opt","0","--poses","--output","map","--output_dir","."]
        if mode != "仅轨迹":
            args += ["--cloud","--voxel",str(voxel)]
            if mode=="激光点云":
                args.append("--scan")
        args.append(src.name)
        notify("全局优化与导出")
        with (result/"engine.log").open("wb") as log:
            with external_libraries():
                proc = subprocess.Popen(args,cwd=tmp,env=engine_environment(),stdout=log,stderr=subprocess.STDOUT,
                                    creationflags=getattr(subprocess,"CREATE_NO_WINDOW",0))
            while proc.poll() is None:
                if cancel.wait(.15):
                    proc.kill()
                    proc.wait()
                    raise RuntimeError("已取消")
        outputs = [p for p in Path(tmp).glob("map*") if p.is_file() and p.stat().st_size]
        if proc.returncode or not any("_poses." in f.name for f in outputs) or (
                mode!="仅轨迹" and not any(f.suffix==".ply" for f in outputs)):
            raise RuntimeError("未生成所需文件，请检查数据源和引擎版本。日志 "+str(result/"engine.log"))
        for p in outputs:
            shutil.move(p,result/p.name)
        info = survey(src)
        info["path"] = Path(path)
        report(info,result,[],[])
    return result
