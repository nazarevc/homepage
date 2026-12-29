# Converts one animation of a Meshy rigged GLB to a Powder Run clip for a rider made with glb_rig2.py.
# For each of the 18 game joints it stores, per frame, the movement of that joint from its rest place: a rotation (4 numbers) and a shift (3 numbers), in game units.
# Usage: python3 -I glb_clip.py <file.glb> <name> <height> [animation name] [most seconds, default 12]   ->  powder/riders/<name>.dance.bin
import numpy as np, json, struct, sys
src, name, H = sys.argv[1], sys.argv[2], float(sys.argv[3]); want = sys.argv[4] if len(sys.argv) > 4 else ''; MAXS = float(sys.argv[5]) if len(sys.argv) > 5 else 12.0; FPS = 20
f = open(src, 'rb').read(); l = struct.unpack('<I', f[12:16])[0]; j = json.loads(f[20:20 + l]); bin0 = f[20 + l + 8:]
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def acc(i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]; dt = np.dtype(CT[a['componentType']]); n = NC[a['type']]
    o = bv.get('byteOffset', 0) + a.get('byteOffset', 0); st = bv.get('byteStride', 0)
    if st and st != dt.itemsize * n: return np.stack([np.frombuffer(bin0, dt, n, o + k * st) for k in range(a['count'])])
    return np.frombuffer(bin0, dt, a['count'] * n, o).reshape(a['count'], n)
P = acc(j['meshes'][0]['primitives'][0]['attributes']['POSITION']).astype(np.float64); ymin = float(P[:, 1].min()); k = H / float(P[:, 1].max() - ymin)
skin = j['skins'][0]; nodes = j['nodes']; par = {}; IBM = acc(skin['inverseBindMatrices']).astype(np.float64).reshape(-1, 4, 4).transpose(0, 2, 1)
for i, nd in enumerate(nodes):
    for c in nd.get('children', []): par[c] = i
def qm(q):
    x, y, z, w = q; return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])
def mq(m):
    t = m[0, 0] + m[1, 1] + m[2, 2]
    if t > 0: s = np.sqrt(t + 1) * 2; q = [(m[2, 1] - m[1, 2]) / s, (m[0, 2] - m[2, 0]) / s, (m[1, 0] - m[0, 1]) / s, s / 4]
    elif m[0, 0] > m[1, 1] and m[0, 0] > m[2, 2]: s = np.sqrt(1 + m[0, 0] - m[1, 1] - m[2, 2]) * 2; q = [s / 4, (m[0, 1] + m[1, 0]) / s, (m[0, 2] + m[2, 0]) / s, (m[2, 1] - m[1, 2]) / s]
    elif m[1, 1] > m[2, 2]: s = np.sqrt(1 + m[1, 1] - m[0, 0] - m[2, 2]) * 2; q = [(m[0, 1] + m[1, 0]) / s, s / 4, (m[1, 2] + m[2, 1]) / s, (m[0, 2] - m[2, 0]) / s]
    else: s = np.sqrt(1 + m[2, 2] - m[0, 0] - m[1, 1]) * 2; q = [(m[0, 2] + m[2, 0]) / s, (m[1, 2] + m[2, 1]) / s, s / 4, (m[1, 0] - m[0, 1]) / s]
    return np.array(q)
an = [a for a in j['animations'] if not want or a.get('name') == want]; an = max(an, key=lambda a: max(j['accessors'][s['input']]['max'][0] for s in a['samplers']))
ch = {}
for c in an['channels']: s = an['samplers'][c['sampler']]; ch[(c['target']['node'], c['target']['path'])] = (acc(s['input']).reshape(-1).astype(np.float64), acc(s['output']).astype(np.float64))
dur = min(MAXS, max(v[0][-1] for v in ch.values())); nf = int(dur * FPS)
def samp(node, path, t, dflt):
    if (node, path) not in ch: return np.array(nodes[node].get(path, dflt), float)
    ti, v = ch[(node, path)]; i = int(np.searchsorted(ti, t)); 
    if i <= 0: return v[0]
    if i >= len(ti): return v[-1]
    u = (t - ti[i - 1]) / (ti[i] - ti[i - 1]); a, b = v[i - 1], v[i]
    if path == 'rotation':
        if np.dot(a, b) < 0: b = -b
        q = a + (b - a) * u; return q / np.linalg.norm(q)
    return a + (b - a) * u
def local(i, t):
    M = np.eye(4); M[:3, :3] = qm(samp(i, 'rotation', t, [0, 0, 0, 1])) * np.array(nodes[i].get('scale', [1, 1, 1])); M[:3, 3] = samp(i, 'translation', t, [0, 0, 0]); return M
nm = {nodes[i]['name']: n for n, i in enumerate(skin['joints'])}
def pick(*a):
    for x in a:
        if x in nm: return nm[x]
    raise SystemExit('no joint ' + str(a))
REP = [pick('Hips'), pick('Head', 'neck')]
for s in ('Left', 'Right'): REP += [pick(s + 'UpLeg'), pick(s + 'Leg'), pick(s + 'Foot')]
for s in ('Left', 'Right'): REP += [pick(s + 'Arm'), pick(s + 'ForeArm'), pick(s + 'Hand')]
REP += [pick('Spine01', 'Spine02'), pick('Spine', 'Spine01')] + [pick(s + 'HandMiddle1', s + 'HandIndex1', s + 'Hand') for s in ('Left', 'Right')]
C = np.array([[0, 0, 1.], [0, 1, 0], [-1, 0, 0]]); sft = np.array([0, -ymin * k, 0]); out = np.zeros((nf, 18, 7), np.float32); prev = [None] * 18; lo = 9
for fi in range(nf):
    t = fi / FPS; memo = {}
    def world(i):
        if i not in memo: memo[i] = (world(par[i]) if i in par else np.eye(4)) @ local(i, t)
        return memo[i]
    for g, jn in enumerate(REP):
        D = world(skin['joints'][jn]) @ IBM[jn]; R = C @ D[:3, :3] @ C.T; q = mq(R); q /= np.linalg.norm(q)
        if prev[g] is not None and np.dot(prev[g], q) < 0: q = -q
        prev[g] = q; out[fi, g, :4] = q; out[fi, g, 4:] = k * (C @ D[:3, 3]) + sft - R @ sft
    for g in (4, 7):
        D = world(skin['joints'][REP[g]]); lo = min(lo, (D[1, 3] - ymin) * k)
open(__file__.rsplit('/', 2)[0] + '/powder/riders/' + name + '.dance.bin', 'wb').write(struct.pack('<II', nf, FPS) + out.tobytes())
print(name, an.get('name'), 'frames', nf, 'seconds', round(dur, 2), 'bytes', 8 + out.nbytes, 'lowest ankle', round(lo, 3), 'points', len(P))
