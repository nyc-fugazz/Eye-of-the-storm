"""Bakes every real street into roads.pak: one record per straight piece.
Usage: python3 tools/bake_roads.py <input_dir> public/data/roads.pak   (same inputs as bake_city.py)
Record, Int16: ax az bx bz (quarter metres), ya yb (quarter metres), start distance (metres), class*256 + half width (quarter metres)
"""
import sys, json, math, gzip, struct
import numpy as np, shapely, pyarrow.parquet as pq
from shapely.ops import unary_union
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
LON0, LAT0 = -74.0125, 40.7600; KX = 111320*math.cos(math.radians(LAT0)); KZ = 111132; Q = 4
XMIN, XMAX, ZMIN, ZMAX = -5200, 5500, -8100, 8150; BOX = shapely.box(XMIN, ZMIN, XMAX, ZMAX)
def load(name):
    t = pq.read_table(f'{SRC}/{name}.parquet').to_pydict(); g = shapely.from_wkb(t['geometry'])
    t['g'] = shapely.transform(g, lambda c: np.c_[(c[:, 0]-LON0)*KX, -(c[:, 1]-LAT0)*KZ]); return t
tx0, tx1, ty0, ty1 = map(int, open(f'{SRC}/elev/range.txt').read().split())
E = np.vstack([np.hstack([np.asarray(Image.open(f'{SRC}/elev/{x}_{y}.png').convert('RGB')).astype(float) for x in range(tx0, tx1+1)]) for y in range(ty0, ty1+1)]); E = E[..., 0]*256+E[..., 1]+E[..., 2]/256-32768
def elev(x, z):
    lon = np.asarray(x)/KX+LON0; lat = np.radians(-np.asarray(z)/KZ+LAT0); n = 2**13
    px = ((lon+180)/360*n-tx0)*256; py = ((1-np.arcsinh(np.tan(lat))/np.pi)/2*n-ty0)*256
    return np.clip(E[np.clip(py.astype(int), 0, E.shape[0]-1), np.clip(px.astype(int), 0, E.shape[1]-1)], 2.4, 140)
W = load('water'); water = unary_union([shapely.make_valid(g).intersection(BOX) for g, s in zip(W['g'], W['subtype']) if s in ('ocean', 'river', 'canal') and 'Polygon' in g.geom_type]).buffer(0)
land = BOX.difference(water); shapely.prepare(land)
# class: kind of traffic, half width in metres
SP = dict(motorway=(3, 7), trunk=(3, 7), primary=(2, 9), secondary=(2, 8.5), tertiary=(1, 6.5), residential=(0, 5), unclassified=(0, 5))
R = load('roads'); print('columns', [k for k in R if k != 'g']); out = []
for g, c, s in zip(R['g'], R['class'], R['subtype']):
    if s != 'road' or c not in SP: continue
    k, hw = SP[c]
    for l in shapely.get_parts(g):
        if l.geom_type != 'LineString': continue
        P = np.asarray(l.simplify(1.6).coords); d = 0.
        for a, b in zip(P[:-1], P[1:]):
            L = math.dist(a, b); n = max(1, math.ceil(L/260))
            for i in range(n):
                p, q = a+(b-a)*i/n, a+(b-a)*(i+1)/n; m = (p+q)/2
                if XMIN < min(p[0], q[0]) and max(p[0], q[0]) < XMAX and ZMIN < min(p[1], q[1]) and max(p[1], q[1]) < ZMAX and land.contains(shapely.Point(m)): out.append((*p, *q, d+L*i/n, k, hw))
            d += L
A = np.array(out); T = np.floor(A[:, :2]/900); A = A[np.lexsort((T[:, 0], T[:, 1]))]
rec = np.c_[np.round(A[:, :4]*Q), np.round(elev(A[:, 0], A[:, 1])*Q), np.round(elev(A[:, 2], A[:, 3])*Q), np.round(A[:, 4]) % 30000, A[:, 5]*256+np.round(A[:, 6]*Q)].astype(np.int16)
raw = rec.tobytes(); head = json.dumps(dict(sections=dict(roads=dict(type='int16', offset=0, length=rec.size)))).encode(); head += b' '*(-(4+len(head)) % 4)
open(OUT, 'wb').write(gzip.compress(struct.pack('<I', len(head))+head+raw, 9)); print('pieces', len(rec), 'km', round(np.hypot(A[:, 2]-A[:, 0], A[:, 3]-A[:, 1]).sum()/1000))
