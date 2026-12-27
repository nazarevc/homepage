# Binds an unrigged T-pose model (arrays from glb_dump.py) to the Powder Run joints and writes riders/<name>.bin and .jpg.
# Model space: faces +z, arms along x, y up. Game space: faces +x, y up from the soles, sides along z.
# Usage: glb_rig.py <dump folder> <name>      Prints the joint list to paste into RIDERS in game.js.
import numpy as np, json, struct, sys
from PIL import Image
CFG = {
  'santa': dict(k=0.95, armX=(0.27, 0.12), armY=(0.12, 0.52), headY=(0.40, 0.10), headX=0.4, legY=(-0.30, 0.10), skirt=(-0.44, 0.29, 0.24, -0.04), knee=-0.57, ankle=-0.80, elbow=0.52, wrist=0.76,
                hip=(0.13, -0.33, -0.04), kneeJ=-0.62, ankleJ=(0.12, -0.86), sh=(0.33, 0.37, -0.06), elJ=0.58, wrJ=0.80, neck=(0.45, -0.03), hair=False),
  'holly_two_piece': dict(k=0.9, armX=(0.19, 0.10), armY=(0.36, 0.60), headY=(0.56, 0.08), headX=0.3, legY=(-0.02, 0.10), skirt=(-0.20, 0.17, 0.11, 0.0), knee=-0.37, ankle=-0.80, elbow=0.44, wrist=0.74,
                hip=(0.09, -0.05, -0.01), kneeJ=-0.42, ankleJ=(0.09, -0.86), sh=(0.21, 0.47, 0.0), elJ=0.50, wrJ=0.78, neck=(0.60, -0.03), hair=True),
  'holly': dict(k=0.9, armX=(0.19, 0.10), armY=(0.36, 0.60), headY=(0.56, 0.08), headX=0.3, legY=(-0.06, 0.12), skirt=(9, 9, 9, 0.0), knee=-0.37, ankle=-0.80, elbow=0.44, wrist=0.74,
                hip=(0.1, -0.08, -0.01), kneeJ=-0.42, ankleJ=(0.1, -0.86), sh=(0.21, 0.47, 0.0), elJ=0.50, wrJ=0.78, neck=(0.60, -0.03), hair=True),
}
src, name = sys.argv[1], sys.argv[2]; c = CFG[name]; k = c['k']
P = np.load(src + '/P.npy'); N = np.load(src + '/N.npy'); U = np.load(src + '/U.npy'); I = np.load(src + '/I.npy')
x, y, z = P[:, 0], P[:, 1], P[:, 2]; ax = np.abs(x); ymin = float(y.min())
def sm(t): t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)
n = len(P); W = np.zeros((n, 14))
wA = sm((ax - c['armX'][0]) / c['armX'][1]) * ((y > c['armY'][0]) & (y < c['armY'][1])); wA[(y >= c['armY'][1] - 0.02) & (ax < c['headX'])] = 0
isHair = np.zeros(n, bool)
if c['hair']:                                             # long hair hangs past the shoulders: it belongs to the head wherever it is
    T = np.asarray(Image.open(src + '/tex_full.jpg').convert('RGB')).astype(int); h, w = T.shape[:2]
    col = T[np.clip((U[:, 1] % 1 * h).astype(int), 0, h - 1), np.clip((U[:, 0] % 1 * w).astype(int), 0, w - 1)]
    isHair = (col[:, 0] > 150) & (col[:, 1] > 110) & (col[:, 0] - col[:, 2] > 45) & (col[:, 1] - col[:, 2] > 15) & (y > 0.3) & (z < -0.04) & (ax < 0.36)
    wA[isHair] = 0
wH = sm((y - c['headY'][0]) / c['headY'][1]) * (1 - wA); wH[isHair] = 1
wL = sm((c['legY'][0] - y) / c['legY'][1]); sk = c['skirt']; wL[(y > sk[0]) & ((ax > sk[1]) | (np.abs(z - sk[3]) > sk[2]))] = 0
W[:, 0] = np.clip(1 - wA - wH - wL, 0, 1); W[:, 1] = wH
side = sm((x + 0.03) / 0.06); kn = sm((c['knee'] - y) / 0.10); an = sm((c['ankle'] - y) / 0.08); el = sm((ax - c['elbow']) / 0.12); wr = sm((ax - c['wrist']) / 0.08)
for s, sw in ((0, side), (1, 1 - side)):
    W[:, 2 + 3 * s] = wL * sw * (1 - kn); W[:, 3 + 3 * s] = wL * sw * kn * (1 - an); W[:, 4 + 3 * s] = wL * sw * kn * an
    sa = (x > 0) if s == 0 else (x <= 0)
    W[:, 8 + 3 * s] = wA * sa * (1 - el); W[:, 9 + 3 * s] = wA * sa * el * (1 - wr); W[:, 10 + 3 * s] = wA * sa * el * wr
idx = np.argsort(-W, axis=1)[:, :4]; w = np.take_along_axis(W, idx, 1); w /= w.sum(1, keepdims=True)
w8 = np.round(w * 255).astype(np.int32); w8[:, 0] += 255 - w8.sum(1)
def conv(a): return np.stack([a[:, 2], a[:, 1], -a[:, 0]], 1)
pos = conv(P).astype(np.float32) * k; pos[:, 1] -= ymin * k
nor4 = np.zeros((n, 4), np.int8); nor4[:, :3] = np.clip(np.round(conv(N) * 127), -127, 127)
uv = np.clip(np.round(U * 65535), 0, 65535).astype(np.uint16)
out = struct.pack('<II', n, len(I)) + pos.tobytes() + nor4.tobytes() + uv.tobytes() + idx.astype(np.uint8).tobytes() + w8.astype(np.uint8).tobytes() + I.astype(np.uint16).tobytes()
dst = __file__.rsplit('/', 2)[0] + '/powder/riders/'
open(dst + name + '.bin', 'wb').write(out); Image.open(src + '/tex_full.jpg').resize((1024, 1024), Image.LANCZOS).save(dst + name + '.jpg', quality=84)
def J(xm, ym, zm): return [round(zm * k, 4), round((ym - ymin) * k, 4), round(-xm * k, 4)]
hp, shd = c['hip'], c['sh']; B = [J(0, hp[1], hp[2]), J(0, c['neck'][0], c['neck'][1])]
for g in (1, -1): B += [J(g * hp[0], hp[1], hp[2]), J(g * hp[0], c['kneeJ'], hp[2]), J(g * c['ankleJ'][0], c['ankleJ'][1], hp[2])]
for g in (1, -1): B += [J(g * shd[0], shd[1], shd[2]), J(g * c['elJ'], shd[1], shd[2]), J(g * c['wrJ'], shd[1], shd[2])]
print(len(out), 'hair points', int(isHair.sum())); print(json.dumps(B))
