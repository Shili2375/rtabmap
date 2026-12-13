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

"""Run with python -m unittest -v from this directory."""
from pathlib import Path
import sqlite3
import struct
import tempfile
import unittest
from contextlib import closing
import numpy as np

import survey as s


def fixture(file):
    with closing(sqlite3.connect(file)) as db:
        db.executescript("""
            CREATE TABLE Admin(version); INSERT INTO Admin VALUES ('0.24.2');
            CREATE TABLE Node(id INTEGER PRIMARY KEY, map_id, stamp, pose);
            CREATE TABLE Link(from_id,to_id,type); INSERT INTO Link VALUES (1,3,1),(3,1,1);
            CREATE TABLE Feature(node_id,word_id); INSERT INTO Feature VALUES (3,1),(4,1),(4,2);
        """)
        for i,(x,y) in enumerate(((0,0),(1,0),(1,1),(0,1)),1):
            db.execute("INSERT INTO Node VALUES (?,0,?,?)",(i,i,struct.pack("<12f",1,0,0,x,0,1,0,y,0,0,1,0)))
        db.commit()


class Tests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.db = self.root/"地图 & test.db"
        fixture(self.db)

    def tearDown(self):
        self.tmp.cleanup()

    def test_report(self):
        info = s.survey(self.db)
        self.assertEqual((info['loops'],info['length'],info['area']),(1,3.,1.))
        out = s.report(info,self.root,["<test>"],["alert"])
        self.assertIn("&lt;test&gt;",out.read_text(encoding="utf8"))
        self.assertTrue((self.root/"trajectory.csv").exists())

    def test_profile(self):
        for scene in s.PROFILES:
            p = s.parameters(scene,250,self.root)
            self.assertEqual(p["Rtabmap/MemoryThr"],250)
            self.assertEqual(p["DbSqlite3/InMemory"],"false")

    def test_monitor(self):
        self.assertEqual(s.frame(self.db)[:3],(4,1.,1.))
        self.assertIn("丢失",s.quality(True,None,None,1,.2))
        self.assertIn("重叠",s.quality(False,.1,1.,1,.2))
        self.assertIn("过快",s.quality(False,None,2.,1,.2))

    def test_snapshot_rollback_and_retention(self):
        versions = s.version_dir(self.root,self.db)
        with closing(sqlite3.connect(self.db)) as db:
            db.execute("PRAGMA journal_mode=WAL")
            db.execute("INSERT INTO Node VALUES (5,0,5,NULL)")
            db.commit()
            db.execute("DELETE FROM Node")
            manual = s.snapshot(self.db,versions)
            self.assertEqual(s.survey(manual)['total'],5)
            db.rollback()
        for _ in range(7):
            s.snapshot(self.db,versions,"auto")
        self.assertEqual(len(list(versions.glob("auto-*.db"))),5)
        copy = s.snapshot(manual,self.root,"resume")
        self.assertEqual(s.survey(copy)['total'],5)
        self.assertTrue(manual.exists())
        bad = self.root/"bad.db"
        bad.write_bytes(b"invalid")
        with self.assertRaises(sqlite3.DatabaseError):
            s.snapshot(bad,versions,"auto")
        self.assertFalse(list(versions.glob("*.part")))
        self.assertEqual(len(list(versions.glob("auto-*.db"))),5)

    def test_ground_and_noise(self):
        pts = np.float32([(x*.1,y*.1,0) for x in range(10) for y in range(10)]+[(1,1,3)])
        self.assertEqual(s.floor_mask(pts,.03).sum(),100)
        self.assertEqual(s.denoise(pts,.15,2).sum(),100)
        self.assertEqual(s.area([(0,0),(0,3),(4,3),(4,0)]),12)
        out = self.root/"data.ply"
        s.write_cloud(out,pts,None)
        np.testing.assert_equal(pts,s.read_cloud(out,128)[0])
        with self.assertRaises(FileExistsError):
            s.write_cloud(out,pts,None)
