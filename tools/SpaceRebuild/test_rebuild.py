import json
import math
import tempfile
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from zipfile import ZipFile
from rebuild import adjust, rebuild


def edge(x, u, kind=0, **kw):
    return dict(x=x, y=0, u=u, v=0, kind=kind, height=2.4, **kw)


class ReconstructionTests(unittest.TestCase):
    def setUp(self):
        self.data = {"tiles": [[1, 1]], "edges": [
            edge(0, 2), edge(2, 3, 1, measured=.86, measuredHeight=2.04),
            edge(3, 5), edge(5, 6, 2), edge(6, 9)]}

    def test_jamb(self):
        pairs, _ = adjust(self.data)
        self.assertAlmostEqual(math.dist(*pairs[1]), .86)
        self.assertEqual(pairs[0][1], pairs[1][0])
        self.assertEqual(pairs[1][1], pairs[2][0])
        self.assertEqual(pairs[4], ([6,0],[9,0]))
        self.assertEqual(pairs[0][0], [0,0])
        self.assertEqual(pairs[2][1], [5,0])

    def test_diagonal(self):
        self.data["edges"][4]["v"] = 4
        self.data["ties"] = [{"a":0,"b":9,"length":10}]
        pairs, _ = adjust(self.data)
        self.assertAlmostEqual(math.dist(pairs[0][0], pairs[4][1]), 10)
        self.assertAlmostEqual(math.dist(*pairs[1]), .86)

    def test_conflict(self):
        self.data["ties"] = [{"a":2,"b":3,"length":1.2}]
        self.assertIn("约束冲突", "\n".join(adjust(self.data)[1]))

    def test_retry_reopen(self):
        with tempfile.TemporaryDirectory() as root:
            src = Path(root)/"project.json"
            src.write_text(json.dumps(self.data), encoding="utf8")
            before = src.read_bytes()
            with self.assertRaises(ValueError):
                rebuild({"edges":[]},root)
            for _ in range(2):
                rebuild(json.loads(src.read_bytes()),root)
                with ZipFile(Path(root)/"space.zip") as z:
                    self.assertIsNone(z.testzip())
                    self.assertEqual(len(z.namelist()),4)
                    ET.fromstring(z.read("plan.svg"))
                    self.assertEqual(z.read("space.usdz").index(b"#usda") % 64, 0)
                    obj = z.read("space.obj")
                    self.assertEqual(obj.count(b"\nf "),4)
                    self.assertIn(b"opening_2",obj)
                    self.assertNotIn(b"wall_4",obj)
            self.assertEqual(before,src.read_bytes())

    def test_invalid(self):
        for bad in [0,-1,math.nan,math.inf,"2.3"]:
            self.data["edges"][1]["measured"]=bad
            with self.assertRaises(ValueError):
                adjust(self.data)


if __name__ == "__main__":
    unittest.main()
