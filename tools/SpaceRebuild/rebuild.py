"""Rebuild from a SpaceFlow JSON. Standard library only, no network access."""
import argparse
import json
import math
import zipfile
from pathlib import Path


def number(x):
    if type(x) not in (int, float) or not math.isfinite(x) or abs(x) > 10000:
        raise ValueError("坐标或尺寸无效")
    return x


def dimension(x):
    if not 0 < number(x) <= 100:
        raise ValueError("尺寸不在支持范围内")
    return x


def adjust(data):
    """Keep surveyed directions. Endpoints that coincide share a jamb.
    Project length constraints locally. Report conflicts instead of silently
    stretching the room to make one opening match.
    """
    edges = data["edges"]
    if len(edges) > 5000:
        raise ValueError("墙段数量过多")
    nodes, lookup, pairs, constraints = [], {}, [], []
    notes = []
    for i, edge in enumerate(edges):
        if edge["kind"] not in (0, 1, 2):
            raise ValueError("无法读取边的类别")
        pair = []
        for a, b in (("x", "y"), ("u", "v")):
            point = [number(edge[a]), number(edge[b])]
            key = tuple(round(v, 4) for v in point)
            if key not in lookup:
                lookup[key] = len(nodes)
                nodes.append(point)
            pair.append(lookup[key])
        pairs.append(pair)
        a, b = pair
        d = math.dist(nodes[a], nodes[b])
        if d < .001:
            raise ValueError("零长度边")
        if edge["kind"] == 2:
            notes.append(f"第 {i+1} 段缺证据，保留空缺")
            continue
        if edge.get("measured") is not None:
            constraints.append((a, b, dimension(edge["measured"]), f"边 {i+1}", d))
    for i, item in enumerate(data.get("ties", [])):
        ends = []
        for key in ("a", "b"):
            ref = item[key]
            if type(ref) is not int or not 0 <= ref < len(edges)*2 or edges[ref//2]["kind"] == 2:
                raise ValueError("跨段尺寸定位无效")
            ends.append(pairs[ref//2][ref%2])
        a, b = ends
        d = math.dist(nodes[a], nodes[b])
        if d < .001:
            raise ValueError("跨段尺寸端点重复")
        constraints.append((a, b, dimension(item["length"]), f"跨段 {i+1}", d))
    for _ in range(80):
        residual = 0
        for a, b, target, _, _ in constraints:
            p, q = nodes[a], nodes[b]
            distance = math.dist(p, q)
            if distance < 1e-6:
                raise ValueError("实测值使端点重合，请核对")
            residual = max(residual, abs(distance-target))
            for axis in range(2):
                delta = (q[axis]-p[axis])*(target-distance)/(2*distance)
                p[axis] -= delta
                q[axis] += delta
        if residual < 1e-6:
            break
    for a, b, target, name, original in constraints:
        error = 1000*(math.dist(nodes[a], nodes[b])-target)
        notes.append(f"{name}  扫描 {original*1000:.1f} mm  实测 {target*1000:.1f} mm  约束残差 {error:+.2f} mm")
        if abs(error) > 1:
            notes.append("约束冲突，请核对实测值")
    return [(nodes[a], nodes[b]) for a, b in pairs], notes


def write_usdz(path, faces):
    """Package a single, aligned USDA layer. Y up for the phone viewer."""
    import struct
    lines = ['#usda 1.0', '(', '    defaultPrim = "Space"', '    metersPerUnit = 1',
             '    upAxis = "Y"', ')', 'def Xform "Space"', '{']
    for group, color in (("Floor", ".76, .83, .86"), ("Walls", ".12, .48, .65"),
                         ("Measured", ".06, .66, .41")):
        items = [face for kind, face in faces if kind == group]
        if not items:
            continue
        points = [f"({x:.6f}, {z:.6f}, {-y:.6f})" for face in items for x,y,z in face]
        counts = ", ".join("4" for _ in items)
        indices = ", ".join(map(str, range(len(points))))
        lines.extend([f'    def Mesh "{group}"', '    {',
                      '        uniform bool doubleSided = true',
                      '        uniform token subdivisionScheme = "none"',
                      f'        int[] faceVertexCounts = [{counts}]',
                      f'        int[] faceVertexIndices = [{indices}]',
                      '        point3f[] points = [' + ", ".join(points) + ']',
                      f'        color3f[] primvars:displayColor = [({color})]',
                      '    }'])
    lines.append("}")
    layer = zipfile.ZipInfo("space.usda")
    n = (-(30 + len(layer.filename) + 4)) % 64
    layer.extra = struct.pack("<HH", 0x1986, n) + bytes(n)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_STORED) as archive:
        archive.writestr(layer, "\n".join(lines)+"\n")


def rebuild(data, dest):
    dest = Path(dest)
    dest.mkdir(exist_ok=True, parents=True)
    pairs, notes = adjust(data)
    obj, svg, points = ["# metres, Z up"], [], []
    faces = []
    vertex = 1

    def quad(name, a, b, c, d):
        nonlocal vertex
        obj.append(f"g {name}")
        for x, y, z in (a, b, c, d):
            obj.append(f"v {x:.6f} {y:.6f} {z:.6f}")
        obj.append("f " + " ".join(str(i) for i in range(vertex, vertex+4)))
        vertex += 4

    tiles = data.get("tiles", [])
    if len(tiles) > 100000:
        raise ValueError("地面数据过大")
    for ix, iy in tiles:
        x, y = number(ix)/5, number(iy)/5
        points.extend([(x, y), (x+.2, y+.2)])
        corners = [(x,y,0), (x+.2,y,0), (x+.2,y+.2,0), (x,y+.2,0)]
        faces.append(("Floor", corners))
        quad("observed_floor", *corners)
        svg.append(f'<rect x="{x}" y="{-y-.2}" width=".2" height=".2" fill="#e2eff3"/>')
    for i, (edge, (a, b)) in enumerate(zip(data["edges"], pairs)):
        kind = edge["kind"]
        measured = edge.get("measured") is not None
        h = edge.get("measuredHeight")
        points.extend([a, b])
        dx, dy = b[0]-a[0], b[1]-a[1]
        if dx*(edge["u"]-edge["x"])+dy*(edge["v"]-edge["y"]) <= 0:
            raise ValueError(f"第 {i+1} 段发生翻转，请核对实测数据")
        if kind == 0:
            height = dimension(h if h is not None else edge["height"])
            corners = [(*a,0), (*b,0), (*b,height), (*a,height)]
            faces.append(("Measured" if measured else "Walls", corners))
            quad(f"wall_{i+1}", *corners)
        elif kind == 1:
            if h is not None:
                h = dimension(h)
                obj.extend([f"g opening_{i+1}", f"v {a[0]} {a[1]} 0", f"v {a[0]} {a[1]} {h}",
                            f"v {b[0]} {b[1]} {h}", f"v {b[0]} {b[1]} 0",
                            f"l {vertex} {vertex+1} {vertex+2} {vertex+3}"])
                vertex += 4
            else:
                notes.append(f"门洞 {i+1} 净高待确认")
        color = "#65737b" if kind == 2 else ("#07834a" if measured else "#1264ac")
        width = ".045" if kind == 0 else ".015"
        dash = ' stroke-dasharray=".08 .06"' if kind == 2 else ""
        label = "待确认" if kind == 2 else ("门洞 " if kind == 1 else "") + f"{math.dist(a,b):.3f} m"
        svg.append(f'<path d="M {a[0]} {-a[1]} L {b[0]} {-b[1]}" stroke="{color}" stroke-width="{width}"{dash}/>')
        svg.append(f'<text x="{a[0]+dx/2}" y="{-a[1]-dy/2-.07}" text-anchor="middle" font-size=".105" fill="{color}">{label}</text>')
    if not points:
        raise ValueError("无可用结构数据")
    xs, ys = zip(*points)
    view = f"{min(xs)-.7} {-max(ys)-.7} {max(xs)-min(xs)+1.4} {max(ys)-min(ys)+1.4}"
    svg.insert(0, f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}">')
    svg.append("</svg>")
    notes[:0] = ["单位为米，原始图像和点云不在此包内。蓝色为扫描估算，绿色为实测约束，虚线待确认。",
                 "仅输出有证据的面。未校准墙高为可见高度。约束残差不能代表独立实测误差。",
                 f"实测约束 {len(data.get('ties', []))+sum(e.get('measured') is not None for e in data['edges'])} 条。"]
    if not tiles:
        notes.append("未确认地面，以相对高度展示墙段，地面标高待验。")
    if not faces:
        raise ValueError("没有可重建的墙或地面")
    write_usdz(dest/"space.usdz", faces)
    with zipfile.ZipFile(dest/"space.zip", "w", zipfile.ZIP_DEFLATED) as archive:
        archive.write(dest/"space.usdz", "space.usdz")
        for name, lines in [("space.obj", obj), ("plan.svg", svg), ("report.txt", notes)]:
            path = dest/name
            path.write_text("\n".join(lines)+"\n", encoding="utf8")
            archive.write(path, name)
    return notes


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    print("\n".join(rebuild(json.loads(args.input.read_bytes()), args.output)))
