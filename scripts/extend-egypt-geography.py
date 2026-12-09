#!/usr/bin/env python3
"""Extend this atlas with public-domain Natural Earth 1:10m data.

Run with system Python/GDAL from repository root and two source GeoJSON files:
  python3 scripts/extend-egypt-geography.py ne_10m_land.geojson ne_10m_rivers_lake_centerlines.geojson
Source repository: https://github.com/nvkelso/natural-earth-vector/tree/master/geojson
"""
import argparse
import json
import re
from pathlib import Path
from osgeo import ogr

ogr.UseExceptions()
p = argparse.ArgumentParser(description=__doc__)
p.add_argument("land")
p.add_argument("rivers")
a = p.parse_args()
path = Path("dist/geography.js")
original = path.read_text()
old = json.loads(re.search(r"const physicalLand=(.*?);\n", original).group(1))
if min(p[0] for poly in old for r in poly for p in r) < 32.05:
    raise SystemExit("Already extended; use the unextended geography.js as input.")

def geometry(t, coords):
    return ogr.CreateGeometryFromJson(json.dumps({"type": t, "coordinates": coords}))

def box(w, s, e, n):
    return geometry("Polygon", [[[w, s], [e, s], [e, n], [w, n], [w, s]]])

def parts(g, typ):
    if g is None or g.IsEmpty(): return
    if g.GetGeometryName() == typ:
        yield g
    else:
        for child in g:
            yield from parts(child, typ)

def rounded(v):
    if isinstance(v, (list, tuple)): return [rounded(x) for x in v]
    return round(v, 5)

def source_parts(filename, extent):
    d = ogr.Open(filename)
    layer = d.GetLayer(0)
    layer.SetSpatialFilterRect(*extent)
    for f in layer:
        yield f

for poly in old:
    for ring in poly:
        if ring[0] != ring[-1]: ring.append(ring[0])

east = geometry("MultiPolygon", old).MakeValid()
original_bounds = box(32.05, 29.92, 37.35, 34.85)
extension_extent = (28.85, 29.20, 34.6, 31.9)
extension = box(*extension_extent).Difference(original_bounds)
western = ogr.Geometry(ogr.wkbMultiPolygon)
for f in source_parts(a.land, extension_extent):
    g = f.GetGeometryRef().Intersection(extension)
    for poly in parts(g, "POLYGON"):
        western.AddGeometry(poly)
unified = east.Union(western.UnionCascaded())
assert unified.IsValid()
land = [rounded(json.loads(g.ExportToJson())["coordinates"]) for g in parts(unified, "POLYGON")]
published = geometry("MultiPolygon", land)
assert published.IsValid(), "Coordinate rounding introduced topology errors."
assert all(published.Intersects(geometry("Point", c)) for c in (
    [29.90977, 31.20144], [32.54334, 31.04045], [31.25000, 30.05000], [35.28194, 32.21361],
))
assert east.Difference(published).Area() < 1e-6, "Existing land footprint changed."

river_extent = (28.85, 29.20, 32.0, 31.65)
nile = []
for f in source_parts(a.rivers, river_extent):
    if f.GetField("name") in {"Nile", "Damietta Branch", "Rosetta Branch"}:
        for g in parts(f.GetGeometryRef().Intersection(box(*river_extent)), "LINESTRING"):
            nile.append(rounded(json.loads(g.ExportToJson())["coordinates"]))
assert len(nile) >= 3, "Missing Nile or delta branches."
compact = lambda o: json.dumps(o, separators=(",", ":"), ensure_ascii=False)
new = re.sub(r"const physicalLand=.*?;\n", "const physicalLand=" + compact(land) + ";\n", original, count=1)
new += "\n// Modern Nile centerlines for orientation, not a reconstruction of the ancient delta.\n"
new += "// Public-domain Natural Earth 1:10m land and rivers; supplemental footprint [28.85,29.20].\n"
new += "const egyptNileLines=" + compact(nile) + ";\n"
path.write_text(new)
print(f"Extended {len(land)} land polygons; {len(nile)} sourced Nile polylines.")
