# Reads an unrigged T-pose GLB (one mesh, one texture) and saves its arrays, its texture, and three point views.
import struct, json, io, sys
import numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
l, _ = struct.unpack('<II', d[12:20]); j = json.loads(d[20:20 + l]); bin0 = d[20 + l + 8:]
print('nodes', len(j['nodes']), 'meshes', len(j.get('meshes', [])), 'skins', len(j.get('skins', [])), 'prims', [len(m['primitives']) for m in j['meshes']], [n for n in j['nodes']])
def acc(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]; n = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3}[a['type']]
    dt = {5126: np.float32, 5123: np.uint16, 5125: np.uint32}[a['componentType']]
    return np.frombuffer(bin0, dt, a['count'] * n, bv.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, n)
pr = j['meshes'][0]['primitives'][0]
P = acc(pr['attributes']['POSITION']); N = acc(pr['attributes']['NORMAL']); U = acc(pr['attributes']['TEXCOORD_0']); I = acc(pr['indices']).ravel()
bv = j['bufferViews'][j['images'][0]['bufferView']]; im = Image.open(io.BytesIO(bin0[bv.get('byteOffset', 0):bv.get('byteOffset', 0) + bv['byteLength']])).convert('RGB')
print('verts', len(P), 'tris', len(I) // 3, 'tex', im.size, 'min', P.min(0), 'max', P.max(0))
im.save(out + '/tex_full.jpg'); np.save(out + '/P.npy', P); np.save(out + '/N.npy', N); np.save(out + '/U.npy', U); np.save(out + '/I.npy', I)
T = np.asarray(im); h, w = T.shape[:2]; col = T[np.clip((U[:, 1] % 1 * h).astype(int), 0, h - 1), np.clip((U[:, 0] % 1 * w).astype(int), 0, w - 1)]
S = 380; img = np.full((2 * S + 40, 3 * (2 * S + 40), 3), 40, np.uint8)
def view(a, b, ox, depth):
    o = np.argsort(depth); X = (ox + S + 20 + P[o, a] * S).astype(int); Y = (S + 20 - P[o, b] * S).astype(int)
    for dx in (0, 1):
        for dy in (0, 1): img[np.clip(Y + dy, 0, img.shape[0] - 1), np.clip(X + dx, 0, img.shape[1] - 1)] = col[o]
view(0, 1, 0, P[:, 2]); view(0, 1, 2 * S + 40, -P[:, 2]); view(2, 1, 4 * S + 80, P[:, 0])
for yy in np.arange(-1, 1.001, 0.1):                      # a ruler: one tick each 0.1
    r = int(S + 20 - yy * S); img[r, :12] = 255
Image.fromarray(img).save(out + '/views.png')
x, y, z = P[:, 0], P[:, 1], P[:, 2]
for yy in np.arange(P[:, 1].min(), P[:, 1].max(), 0.07):
    m = (y > yy) & (y < yy + 0.07)
    if m.sum(): print(round(float(yy), 2), m.sum(), 'x', x[m].min().round(2), x[m].max().round(2), 'z', z[m].min().round(2), z[m].max().round(2))
