# Converts a rigged GLB (Meshy auto-rig, 52 joints, T-pose, faces +z) to the Powder Run format: its own skin weights are
# folded onto the game's 18 joints (14 plus mid spine, chest and one finger joint per hand). Writes riders/<name>.bin and .jpg and prints the joint list for RIDERS[i].model.B in game.js.
# Usage: python3 -I glb_rig2.py <file.glb> <name> [height in game units, default 1.62]
import numpy as np, json, struct, sys, io
from PIL import Image
src, name = sys.argv[1], sys.argv[2]; H = float(sys.argv[3]) if len(sys.argv) > 3 else 1.62
f = open(src, 'rb').read(); l = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + l]); bin0 = f[20 + l + 8:]
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def acc(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]; dt = np.dtype(CT[a['componentType']]); n = NC[a['type']]
    o = bv.get('byteOffset', 0) + a.get('byteOffset', 0); st = bv.get('byteStride', 0)
    if st and st != dt.itemsize * n: return np.stack([np.frombuffer(bin0, dt, n, o + k * st) for k in range(a['count'])])
    return np.frombuffer(bin0, dt, a['count'] * n, o).reshape(a['count'], n)
pr = j['meshes'][0]['primitives'][0]; A = pr['attributes']
P = acc(A['POSITION']).astype(np.float64); N = acc(A['NORMAL']).astype(np.float64); U = acc(A['TEXCOORD_0']).astype(np.float64); I = acc(pr['indices']).reshape(-1)
JI = acc(A['JOINTS_0']).astype(int); JW = acc(A['WEIGHTS_0']).astype(np.float64); JW = JW / (255.0 if JW.max() > 1.5 else 1.0)
skin = j['skins'][0]; nodes = j['nodes']; par = {}
for i, nd in enumerate(nodes):
    for c in nd.get('children', []): par[c] = i
def quat(q):
    x, y, z, w = q; return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
def local(i):
    nd = nodes[i]; M = np.eye(4); M[:3, :3] = quat(nd.get('rotation', [0, 0, 0, 1])) * np.array(nd.get('scale', [1, 1, 1])); M[:3, 3] = nd.get('translation', [0, 0, 0]); return M
def world(i): return (world(par[i]) if i in par else np.eye(4)) @ local(i)
pos = {nodes[i]['name']: world(i)[:3, 3] for i in skin['joints']}
def slot(nm):
    s = 0 if nm.startswith('Left') else 1
    if nm in ('Head', 'neck'): return 1
    if 'UpLeg' in nm: return 2 + 3 * s
    if nm.endswith('Leg'): return 3 + 3 * s
    if 'Foot' in nm or 'Toe' in nm: return 4 + 3 * s
    if 'Hand' in nm and 'Thumb' not in nm and nm[-1] in '123': return 16 + s
    if 'Hand' in nm: return 10 + 3 * s
    if 'ForeArm' in nm: return 9 + 3 * s
    if nm.endswith('Arm'): return 8 + 3 * s
    if nm in ('Spine02', 'Spine01'): return 14
    if nm == 'Spine' or 'Shoulder' in nm: return 15
    return 0
smap = np.array([slot(nodes[i]['name']) for i in skin['joints']]); n = len(P); W = np.zeros((n, 18))
for c in range(4): np.add.at(W, (np.arange(n), smap[JI[:, c]]), JW[:, c])
idx = np.argsort(-W, axis=1)[:, :4]; w = np.take_along_axis(W, idx, 1); w /= w.sum(1, keepdims=True)
w8 = np.round(w * 255).astype(np.int32); w8[:, 0] += 255 - w8.sum(1)
ymin = float(P[:, 1].min()); k = H / float(P[:, 1].max() - ymin)
def conv(a): return np.stack([a[:, 2], a[:, 1], -a[:, 0]], 1)
p2 = conv(P).astype(np.float32) * k; p2[:, 1] -= ymin * k
nor4 = np.zeros((n, 4), np.int8); nor4[:, :3] = np.clip(np.round(conv(N) * 127), -127, 127)
uv = np.clip(np.round(U * 65535), 0, 65535).astype(np.uint16)
out = struct.pack('<II', n, len(I)) + p2.tobytes() + nor4.tobytes() + uv.tobytes() + idx.astype(np.uint8).tobytes() + w8.astype(np.uint8).tobytes() + I.astype(np.uint16).tobytes()
dst = __file__.rsplit('/', 2)[0] + '/powder/riders/'; open(dst + name + '.bin', 'wb').write(out)
im = j['images'][0]; bv = j['bufferViews'][im['bufferView']]; o = bv.get('byteOffset', 0)
Image.open(io.BytesIO(bin0[o:o + bv['byteLength']])).convert('RGB').resize((1024, 1024), Image.LANCZOS).save(dst + name + '.jpg', quality=84)
def J(v, x0=None): return [round(float(v[2]) * k, 4), round((float(v[1]) - ymin) * k, 4), round(-(float(v[0]) if x0 is None else x0) * k, 4)]
hipY = (pos['LeftUpLeg'][1] + pos['RightUpLeg'][1]) / 2; hz = (pos['LeftUpLeg'][2] + pos['RightUpLeg'][2]) / 2
def sym(a, b, g): m = (np.abs(pos[a]) + np.abs(pos[b])) / 2; return np.array([g * m[0], (pos[a][1] + pos[b][1]) / 2, (pos[a][2] + pos[b][2]) / 2])
B = [J(np.array([0, hipY, hz])), J(np.array([0, pos['neck'][1], hz]))]
for g in (1, -1):
    h = sym('LeftUpLeg', 'RightUpLeg', g); kn = sym('LeftLeg', 'RightLeg', g); an = sym('LeftFoot', 'RightFoot', g)
    B += [J(np.array([h[0], hipY, hz])), J(np.array([h[0], kn[1], hz])), J(np.array([h[0], an[1], hz]))]
for g in (1, -1):
    sh = sym('LeftArm', 'RightArm', g); el = sym('LeftForeArm', 'RightForeArm', g); wr = sym('LeftHand', 'RightHand', g)
    B += [J(np.array([sh[0], sh[1], hz])), J(np.array([el[0], sh[1], hz])), J(np.array([wr[0], sh[1], hz]))]
B += [J(np.array([0, pos['Spine01'][1], hz])), B[0]]
for g in (1, -1): kn = sym('LeftHandMiddle1', 'RightHandMiddle1', g); sh = sym('LeftArm', 'RightArm', g); B += [J(np.array([kn[0], sh[1], hz]))]
print(len(out), 'points', n, 'scale', round(k, 4), 'slots used', sorted(set(smap.tolist())), 'weight per slot', np.round(W.sum(0) / n, 3).tolist()); print(json.dumps(B))
