"""Downloads the raw public data that bake_city.py needs. Usage: python3 tools/fetch_data.py <dir>  (pip install pyarrow)"""
import os, sys, math, urllib.request
import pyarrow.dataset as ds, pyarrow.compute as pc, pyarrow.parquet as pq, pyarrow.fs as fs
OUT = sys.argv[1]; os.makedirs(f'{OUT}/elev', exist_ok=True)
RELEASE = os.environ.get('OVERTURE_RELEASE', '2026-12-16.0')   # old releases are removed; list the bucket for the current one
BOX = (-74.080, 40.682, -73.925, 40.835)
kw = {}
if os.environ.get('HTTPS_PROXY'): kw['proxy_options'] = os.environ['HTTPS_PROXY']
if os.environ.get('SSL_CERT_FILE'): kw['tls_ca_file_path'] = os.environ['SSL_CERT_FILE']
s3 = fs.S3FileSystem(anonymous=True, region='us-west-2', **kw)
def pull(theme, typ, cols, name):
    d = ds.dataset(f'overturemaps-us-west-2/release/{RELEASE}/theme={theme}/type={typ}/', filesystem=s3, format='parquet')
    f = (pc.field('bbox', 'xmin') < BOX[2]) & (pc.field('bbox', 'xmax') > BOX[0]) & (pc.field('bbox', 'ymin') < BOX[3]) & (pc.field('bbox', 'ymax') > BOX[1])
    t = d.to_table(columns=[c for c in cols if c in d.schema.names], filter=f); pq.write_table(t, f'{OUT}/{name}.parquet'); print(name, t.num_rows)
pull('buildings', 'building', ['id', 'geometry', 'height', 'num_floors', 'has_parts', 'names', 'class', 'subtype'], 'buildings')
pull('buildings', 'building_part', ['id', 'building_id', 'geometry', 'height', 'min_height', 'num_floors', 'roof_shape', 'roof_height'], 'parts')
pull('base', 'water', ['id', 'geometry', 'subtype', 'class', 'names'], 'water')
pull('base', 'infrastructure', ['id', 'geometry', 'subtype', 'class', 'names'], 'infra')
pull('base', 'land_use', ['id', 'geometry', 'subtype', 'class', 'names'], 'landuse')
pull('base', 'land', ['id', 'geometry', 'subtype', 'class'], 'land')
pull('transportation', 'segment', ['id', 'geometry', 'subtype', 'class'], 'roads')
n = 2**13
tile = lambda lon, lat: (int((lon+180)/360*n), int((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n))
x0, y1 = tile(BOX[0]-.005, BOX[1]-.005); x1, y0 = tile(BOX[2]+.005, BOX[3]+.005)
open(f'{OUT}/elev/range.txt', 'w').write(f'{x0} {x1} {y0} {y1}')
for x in range(x0, x1+1):
    for y in range(y0, y1+1): urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/13/{x}/{y}.png', f'{OUT}/elev/{x}_{y}.png')
