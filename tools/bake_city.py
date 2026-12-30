"""Bakes real NYC / Hudson waterfront data into one compact binary the game loads.

Inputs (pulled from public sources, see tools/README.md):
  buildings, parts, water, infra, roads .parquet  - Overture Maps
  elev/{x}_{y}.png                                - AWS terrain tiles (terrarium)
Usage: python3 tools/bake_city.py <input_dir> public/data/nyc.bin
World frame: metres, +x east, +z south, y up. Origin is mid-Hudson off W 44th St.
"""
import sys, json, math
import numpy as np, shapely, pyarrow.parquet as pq, mapbox_earcut as earcut
from shapely.ops import unary_union
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]
LON0, LAT0 = -74.0125, 40.7600
KX = 111320 * math.cos(math.radians(LAT0)); KZ = 111132
Q = 4                                   # quarter-metre units in Int16
XMIN, XMAX, ZMIN, ZMAX = -5200, 5500, -8100, 8150
BOX = shapely.box(XMIN, ZMIN, XMAX, ZMAX)
rng = np.random.default_rng(7)

def load(name):
    t = pq.read_table(f'{SRC}/{name}.parquet').to_pydict()
    g = shapely.from_wkb(t['geometry'])
    t['g'] = shapely.transform(g, lambda c: np.c_[(c[:, 0]-LON0)*KX, -(c[:, 1]-LAT0)*KZ])
    return t

# ---------- terrain ----------
tx0, tx1, ty0, ty1 = map(int, open(f'{SRC}/elev/range.txt').read().split())
rows = []
for y in range(ty0, ty1+1):
    rows.append(np.hstack([np.asarray(Image.open(f'{SRC}/elev/{x}_{y}.png').convert('RGB')).astype(float) for x in range(tx0, tx1+1)]))
E = np.vstack(rows); E = E[..., 0]*256 + E[..., 1] + E[..., 2]/256 - 32768
def elev(x, z):
    lon = np.asarray(x)/KX + LON0; lat = np.radians(-np.asarray(z)/KZ + LAT0); n = 2**13
    px = ((lon+180)/360*n - tx0)*256; py = ((1-np.arcsinh(np.tan(lat))/np.pi)/2*n - ty0)*256
    i = np.clip(px.astype(int), 0, E.shape[1]-1); j = np.clip(py.astype(int), 0, E.shape[0]-1)
    return np.clip(E[j, i], 2.4, 140)

# ---------- land ----------
W = load('water')
wet = [g for g, s in zip(W['g'], W['subtype']) if s in ('ocean', 'river', 'canal') and 'Polygon' in g.geom_type]
water = unary_union([shapely.make_valid(g).intersection(BOX) for g in wet]).buffer(0)
I = load('infra')
piers = unary_union([(g if 'Polygon' in g.geom_type else g.buffer(5)) for g, c in zip(I['g'], I['class']) if c == 'pier'])
land = BOX.difference(water).union(piers.intersection(BOX)).buffer(1.5).buffer(-1.5).simplify(2.0)
land = shapely.MultiPolygon([p for p in shapely.get_parts(land) if p.area > 900 and p.geom_type == 'Polygon'])
print('land km2', land.area/1e6, 'polys', len(land.geoms))

# ---------- buildings ----------
B, P = load('buildings'), load('parts')
parts = {}
for k, b in enumerate(P['building_id']): parts.setdefault(b, []).append(k)
SKIP = {'2 World Trade Center', 'Statue of Liberty'}   # not standing / modelled in code
SPECIAL = {'One World Trade Center'}    # tapered form is generated in code
stream, tris, nb, special, towers = [], 0, 0, {}, []
gcell = 50; GW, GH = int((XMAX-XMIN)/gcell), int((ZMAX-ZMIN)/gcell)
grid = np.zeros((GH, GW)); dens = np.zeros((GH, GW))

def emit(poly, y0, y1, y2, typ, base, style, seed):
    """One extruded prism (typ 0) or prism + pyramid cap (typ 1)."""
    global nb
    tall = max(y1, y2)
    for p in shapely.get_parts(poly):
        if p.geom_type != 'Polygon' or p.area < 12: continue
        q = p.minimum_rotated_rectangle if tall < 60 and p.area > .72*p.minimum_rotated_rectangle.area else p.simplify(1.2 if tall > 60 else 2.5)
        if q.geom_type != 'Polygon' or q.is_empty: continue
        c = np.asarray(shapely.geometry.polygon.orient(shapely.Polygon(q.exterior), 1).exterior.coords)[:-1]
        if len(c) < 3 or len(c) > 120: continue
        stream.extend([len(c), typ | style << 4, round((base+y0)*Q), round((base+y1)*Q), round((base+y2)*Q), seed])
        stream.extend(np.round(c*Q).astype(int).ravel().tolist()); nb += 1
        x0, z0, x1, z1 = q.bounds
        i0, i1 = int((x0-XMIN)//gcell), int((x1-XMIN)//gcell); j0, j1 = int((z0-ZMIN)//gcell), int((z1-ZMIN)//gcell)
        s = np.s_[max(j0, 0):j1+1, max(i0, 0):i1+1]; grid[s] = np.maximum(grid[s], base+tall)

inbox = shapely.within(shapely.centroid(B['g']), BOX.buffer(-60))
for k in np.flatnonzero(inbox):
    g = B['g'][k]; nm = (B['names'][k] or {}).get('primary')
    if nm in SKIP: continue
    c = g.centroid; h = B['height'][k] or (B['num_floors'][k] or 0)*3.4
    ps = [j for j in parts.get(B['id'][k], []) if (P['height'][j] or 0) > 3]
    h = max([h] + [P['height'][j] for j in ps])
    ci, cj = int((c.x-XMIN)//gcell), int((c.y-ZMIN)//gcell); dens[cj, ci] += g.area*min(h, 60)/gcell**2
    if h < 11 or g.area < 60: continue
    if h < 16 and g.area < 180: continue
    base = float(elev(c.x, c.y)); seed = int(rng.integers(1, 30000))
    if nm in SPECIAL:
        special[nm] = dict(x=c.x, z=c.y, base=base, ang=0.0); grid[cj-1:cj+2, ci-1:ci+2] = 545; continue
    r = rng.random(); style = (1 if r < .7 else 0) if h > 150 else (1 if r < .3 else 0) if h > 60 else (1 if r < .1 else 0)
    if nm in ('Empire State Building', 'Chrysler Building'): style = 0
    if style == 0 and 24 < h < 115 and g.area > 260 and c.x > 250 and rng.random() < .33:   # rooftop water tank
        q = g.representative_point(); towers.append((q.x, q.y, base+h, seed))
    if ps:
        cover = unary_union([shapely.make_valid(P['g'][j]) for j in ps]).area
        if cover < .7*g.area:
            low = min([P['min_height'][j] or P['height'][j] for j in ps]); emit(g, -4, max(low, 6), max(low, 6), 0, base, style, seed)
        for j in ps:
            y0 = P['min_height'][j] or -4; y1 = P['height'][j]; rs = P['roof_shape'][j]
            if rs in ('pyramidal', 'dome', 'onion', 'hipped', 'round') and h > 50:
                rh = P['roof_height'][j] or (y1-max(y0, 0) if y0 > 0 else min(y1*.3, 25)); emit(P['g'][j], y0, y1-min(rh, y1-max(y0, 0)), y1, 1, base, style, seed)
            else: emit(P['g'][j], y0, y1, y1, 0, base, style, seed)
    else: emit(g, -4, h, h, 0, base, style, seed)
print('prisms', nb, 'int16', len(stream), 'special', special)

# ---------- terrain mesh ----------
from scipy.ndimage import maximum_filter, gaussian_filter
glow = np.clip(gaussian_filter(dens, 1.6)/14, 0, 1)
C = 80; verts, vid, idx = [], {}, []
def vtx(x, z):
    key = (round(x*Q), round(z*Q))
    if key not in vid: vid[key] = len(verts); verts.append(key)
    return vid[key]
shapely.prepare(land)
xs = np.arange(XMIN, XMAX, C); zs = np.arange(ZMIN, ZMAX, C)
for x in xs:
    cells = shapely.box(x, zs, np.minimum(x+C, XMAX), np.minimum(zs+C, ZMAX))
    full = shapely.contains(land, cells); hit = shapely.intersects(land, cells)
    for z, cell, f, ht in zip(zs, cells, full, hit):
        if f:
            x1, z1 = min(x+C, XMAX), min(z+C, ZMAX); a, b, c, d = vtx(x, z), vtx(x1, z), vtx(x1, z1), vtx(x, z1); idx += [a, d, b, b, d, c]
        elif ht:
            for p in shapely.get_parts(cell.intersection(land)):
                if p.geom_type != 'Polygon' or p.area < 4: continue
                p = shapely.geometry.polygon.orient(p, 1)
                rings = [np.asarray(p.exterior.coords)[:-1]] + [np.asarray(r.coords)[:-1] for r in p.interiors]
                pts = np.vstack(rings); t = earcut.triangulate_float64(pts, np.cumsum([len(r) for r in rings]).astype(np.uint32))
                ids = [vtx(*q) for q in pts]
                for a, b, c in t.reshape(-1, 3):
                    A = (pts[b]-pts[a]); D = (pts[c]-pts[a]); idx += [ids[a], ids[c], ids[b]] if A[0]*D[1]-A[1]*D[0] > 0 else [ids[a], ids[b], ids[c]]
V = np.array(verts); ev = elev(V[:, 0]/Q, V[:, 1]/Q)
gi = np.clip(((V[:, 0]/Q-XMIN)//gcell).astype(int), 0, GW-1); gj = np.clip(((V[:, 1]/Q-ZMIN)//gcell).astype(int), 0, GH-1)
# piers and shoreline sit low
shore = shapely.distance(shapely.points(V/Q), water.difference(piers)) < 3
ev[shore] = np.minimum(ev[shore], 3.0)
onpier = shapely.distance(shapely.points(V/Q), piers) < 1; ev[onpier] = 2.6
landv = np.c_[V, np.round(ev*Q), np.round(glow[gj, gi]*255)].astype(np.int16)
coast = []
for p in land.geoms:
    for r in [p.exterior, *p.interiors]:
        c = np.asarray(r.coords)
        for a, b in zip(c[:-1], c[1:]):
            if min(a[0], b[0]) <= XMIN+1 or max(a[0], b[0]) >= XMAX-1 or min(a[1], b[1]) <= ZMIN+1 or max(a[1], b[1]) >= ZMAX-1: continue
            coast += [*a, *b]
coast = np.round(np.array(coast)*Q).astype(np.int16)
print('land verts', len(landv), 'tris', len(idx)//3, 'coast segs', len(coast)//4)

# ---------- street lights ----------
R = load('roads'); L = []
SP = dict(motorway=(38, 2), trunk=(38, 2), primary=(42, 1), secondary=(46, 1), tertiary=(55, 0), residential=(62, 0), unclassified=(80, 0))
for g, c, s in zip(R['g'], R['class'], R['subtype']):
    if s != 'road' or c not in SP: continue
    d, k = SP[c]
    for l in shapely.get_parts(g):
        if l.geom_type != 'LineString': continue
        for t in np.arange(rng.random()*d, l.length, d):
            q = l.interpolate(t)
            if XMIN < q.x < XMAX and ZMIN < q.y < ZMAX: L.append((q.x+rng.normal(0, 3), q.y+rng.normal(0, 3), k))
L = np.array(L); on = shapely.contains(land, shapely.points(L[:, :2])); 
L = L[on]; rng.shuffle(L)
lights = np.c_[np.round(L[:, :2]*Q), np.round((elev(L[:, 0], L[:, 1])+8)*Q), L[:, 2]].astype(np.int16)
print('street lights', len(lights))

# ---------- trees, cars, cranes ----------
U, N = load('landuse'), load('land')
T = [(g.x, g.y) for g, c in zip(N['g'], N['class']) if c == 'tree']
for g, c in list(zip(N['g'], N['class']))+list(zip(U['g'], U['class'])):
    if 'Polygon' not in g.geom_type or c not in ('wood', 'forest', 'park', 'scrub'): continue
    g = shapely.make_valid(g); n = int(min(g.area/(230 if c in ('wood', 'forest') else 700), 6000)); a = g.bounds
    if n < 1: continue
    p = shapely.points(rng.uniform(a[0], a[2], n*2), rng.uniform(a[1], a[3], n*2)); T += [(q.x, q.y) for q in p[shapely.contains(g, p)][:n]]
T = np.array(T); T = T[(T[:, 0] > XMIN) & (T[:, 0] < XMAX) & (T[:, 1] > ZMIN) & (T[:, 1] < ZMAX)]; T = T[shapely.contains(land, shapely.points(T))]
bt = shapely.STRtree(B['g']); T = np.delete(T, np.unique(bt.query(shapely.points(T), predicate='within')[0]), 0); rng.shuffle(T); T = T[:30000]
trees = np.c_[np.round(T*Q), np.round(elev(T[:, 0], T[:, 1])*Q), rng.integers(28, 72, len(T))].astype(np.int16)
K = []
for g, c, s in zip(R['g'], R['class'], R['subtype']):
    if s != 'road' or c not in SP or c == 'motorway': continue
    for l in shapely.get_parts(g):
        if l.geom_type != 'LineString' or l.length < 24: continue
        for t in np.arange(rng.random()*60, l.length-6, 34):
            if rng.random() < .55: continue
            a, b = l.interpolate(t), l.interpolate(t+4); d = np.array([b.x-a.x, b.y-a.y]); d /= max(np.hypot(*d), .1); side = 1 if rng.random() < .5 else -1; o = 4.6 if c in ('residential', 'unclassified') else 5.5
            K.append((a.x-d[1]*o*side, a.y+d[0]*o*side, math.atan2(d[0], -d[1])))
K = np.array(K); K = K[(K[:, 0] > XMIN) & (K[:, 0] < XMAX) & (K[:, 1] > ZMIN) & (K[:, 1] < ZMAX)]; K = K[shapely.contains(land, shapely.points(K[:, :2]))]; rng.shuffle(K); K = K[:16000]
cars = np.c_[np.round(K[:, :2]*Q), np.round(elev(K[:, 0], K[:, 1])*Q), np.round(K[:, 2]*1000)].astype(np.int16)
cr = []
for g, c in zip(U['g'], U['class']):
    if c != 'construction' or g.area < 700 or g.area > 30000: continue
    p = shapely.make_valid(g).representative_point()
    if not (250 < p.x < 5000 and -5000 < p.y < 6500) or not land.contains(p): continue
    if any(math.hypot(p.x-q[0], p.y-q[1]) < 420 for q in cr): continue
    i, k = int((p.x-XMIN)//gcell), int((p.y-ZMIN)//gcell); near = grid[k-2:k+3, i-2:i+3].max(); cr.append((p.x, p.y, float(elev(p.x, p.y)), float(np.clip(near*.8, 70, 230))))
    grid[k-1:k+2, i-1:i+2] = np.maximum(grid[k-1:k+2, i-1:i+2], cr[-1][2]+cr[-1][3]+22)
cr = sorted(cr, key=lambda c: -c[3])[:26]
print('trees', len(trees), 'cars', len(cars), 'water tanks', len(towers), 'cranes', len(cr))
# bridges and the Statue also count as obstacles
BR = [(710, 5988, .685, .728, 1052, 90), (1838, 5880, .39, .92, 900, 108), (3365, 5157, .926, .378, 900, 110), (4891, 367, .864, .503, 1140, 115)]
for x, z, dx, dz, L_, h in BR:
    for t in np.arange(-L_/2, L_/2, 20):
        i, k = int((x+dx*t-XMIN)//gcell), int((z+dz*t-ZMIN)//gcell)
        if 0 <= i < GW and 0 <= k < GH: grid[k, i] = max(grid[k, i], h)
i, k = int((-2702-XMIN)//gcell), int((7863-ZMIN)//gcell); grid[k-1:k+2, i-1:i+2] = 100
# distance to shore, metres, for wave height
SC = 25; SW, SH = int((XMAX-XMIN)/SC), int((ZMAX-ZMIN)/SC); sx, sz = np.meshgrid(XMIN+(np.arange(SW)+.5)*SC, ZMIN+(np.arange(SH)+.5)*SC)
from scipy.ndimage import distance_transform_edt
isl = shapely.contains(land, shapely.points(sx, sz)); shoreD = np.clip(distance_transform_edt(~isl)*SC, 0, 255).astype(np.uint8)

# ---------- safety grid: highest thing within ~150 m, used to keep the plane clear of the city ----------
gx, gz = np.meshgrid(XMIN+(np.arange(GW)+.5)*gcell, ZMIN+(np.arange(GH)+.5)*gcell)
ground = np.where(shapely.contains(land, shapely.points(gx, gz)), elev(gx, gz)+12, 0)
top = np.maximum(grid, ground)
safe = np.ceil(np.clip(top, 0, 560)/2.5).astype(np.uint8)

secs = dict(buildings=np.array(stream, np.int16), landVerts=landv, landIndex=np.array(idx, np.uint32), coast=coast, lights=lights, safe=safe, glow=np.round(glow*255).astype(np.uint8),
            trees=trees, cars=cars, tanks=np.array([(round(x*Q), round(z*Q), round(y*Q), s) for x, z, y, s in towers], np.int16), shore=shoreD)
head, blob = {}, b''
for k, a in secs.items():
    blob += b'\0'*(-len(blob) % 4); head[k] = dict(offset=len(blob), length=a.size, type=a.dtype.name); blob += a.tobytes()
meta = dict(q=Q, bounds=[XMIN, XMAX, ZMIN, ZMAX], prisms=nb, safeGrid=dict(w=GW, h=GH, cell=gcell, unit=2.5), special=special, cranes=[[round(v, 1) for v in c] for c in cr], shoreGrid=dict(w=SW, h=SH, cell=SC), sections=head)
j = json.dumps(meta).encode(); j += b' '*(-(len(j)+4) % 4)
import gzip
raw = np.uint32(len(j)).tobytes()+j+blob
open(OUT, 'wb').write(gzip.compress(raw, 9, mtime=0)); print('raw', len(raw))
