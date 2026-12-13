"""Fixture-specific, read-only benchmark for the 640x480 JPEG/RVL database."""
import ctypes as ct
import hashlib
import io
import json
import sqlite3
import struct
import sys
import time
import zlib
from pathlib import Path

import numpy as np
from PIL import Image

db, lib, out = map(Path, sys.argv[1:])
native = ct.CDLL(str(lib.resolve()))
native.unpackRVL.argtypes = [ct.c_char_p, ct.c_void_p]
native.unpackRVL.restype = None
native.replay.argtypes = [ct.c_void_p, ct.c_int, ct.c_bool, ct.c_char_p]
native.replay.restype = None
out.mkdir(parents=True, exist_ok=True)
before = hashlib.sha256(db.read_bytes()).hexdigest()
conn = sqlite3.connect(db.resolve().as_uri() + "?mode=ro", uri=True)
assert conn.execute("pragma quick_check").fetchone()[0] == "ok"
start = time.perf_counter()
ids, poses = conn.execute("select opt_ids,opt_poses from Admin").fetchone()
ids = np.frombuffer(zlib.decompress(ids), "<i4")
poses = np.frombuffer(zlib.decompress(poses), "<f4").reshape(-1, 3, 4)
frames = []
yy, xx = np.mgrid[:480:8, :640:8]
for index in range(0, len(ids), (len(ids)+89)//90):
    rgb, dep, cal = conn.execute("select image,depth,calibration from Data where id=?",
                                (int(ids[index]),)).fetchone()
    params = struct.unpack("<11i9d12f", cal)
    assert params[3:11] == (0, 640, 480, 9, 0, 0, 0, 12)
    assert dep[:16] == struct.pack("<8sii", b"DEPTHRVL", 640, 480)
    depth = np.zeros((480,640), np.uint16)
    native.unpackRVL(dep[16:], depth.ctypes.data)
    z = depth[::8,::8].astype(np.float32)*.001
    k = params[11:20]
    pose = poses[index] @ np.vstack((np.array(params[20:]).reshape(3,4), [0,0,0,1]))
    local = np.stack(((xx-k[2])*z/k[0], (yy-k[5])*z/k[4], z), axis=-1)
    xyz = local @ pose[:,:3].T + pose[:,3]
    colors = np.array(Image.open(io.BytesIO(rgb)).convert("RGB"))[::8,::8]
    samples = np.dstack((xyz, colors, (z>.18)&(z<6)))
    frames.append(np.r_[pose[:,3],samples.ravel()])
conn.close()
data = np.ascontiguousarray(frames, dtype=np.float32)
print("frames",len(data),"shared decode",time.perf_counter()-start,"input",hashlib.sha256(data).hexdigest())
for visual in [False, True]:
    target = out/("visual.json" if visual else "geometry.json")
    native.replay(data.ctypes.data, len(data), visual, bytes(target))
    model = json.loads(target.read_bytes())
    print(target, "tiles", len(model["tiles"]), "wall door unknown",
          [sum(e["kind"]==k for e in model["edges"]) for k in range(3)])
assert before == hashlib.sha256(db.read_bytes()).hexdigest()
print("unchanged",before)
