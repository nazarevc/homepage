# Removes the triangles that join the left lower leg or foot to the right one in a rider file made by glb_rig2.py.
# A generated model that stands with its feet together can have the two boots joined by a skin of triangles; it stretches when the legs part.
# Usage: python3 -I split_legs.py <name> [write]
import numpy as np, struct, sys
p = __file__.rsplit('/', 2)[0] + '/powder/riders/' + sys.argv[1] + '.bin'; b = open(p, 'rb').read(); n, ni = struct.unpack('<II', b[:8]); o = 8 + n * 12 + n * 4 + n * 4
ji = np.frombuffer(b, np.uint8, n * 4, o).reshape(n, 4); jw = np.frombuffer(b, np.uint8, n * 4, o + n * 4).reshape(n, 4).astype(int); o2 = o + n * 8; I = np.frombuffer(b, np.uint16, ni, o2).reshape(-1, 3)
P = np.frombuffer(b, np.float32, n * 3, 8).reshape(n, 3); ji = ji.copy(); mixed = 0; SW = {2: 5, 3: 6, 4: 7, 5: 2, 6: 3, 7: 4}
for v in range(n):                                          # a point that both legs pull goes wholly to the leg on its own side (joints 2 to 4 are the leg at z < 0)
    l = sum(jw[v, c] for c in range(4) if ji[v, c] in (3, 4)); r = sum(jw[v, c] for c in range(4) if ji[v, c] in (6, 7))
    if l > 0 and r > 0:
        mixed += 1; own = (2, 3, 4) if P[v, 2] < 0 else (5, 6, 7)
        for c in range(4):
            if 2 <= ji[v, c] <= 7 and ji[v, c] not in own: ji[v, c] = SW[ji[v, c]]
print('points pulled by both lower legs', mixed)
L = np.zeros(n); R = np.zeros(n)
for c in range(4): L += jw[:, c] * np.isin(ji[:, c], (3, 4)); R += jw[:, c] * np.isin(ji[:, c], (6, 7))
side = np.where((L > 128) & (L > R), 1, np.where((R > 128) & (R > L), 2, 0)); t = side[I]; bad = (t == 1).any(1) & (t == 2).any(1)
print(sys.argv[1], 'triangles', len(I), 'join the two legs', int(bad.sum()))
if len(sys.argv) > 2: K = I[~bad]; open(p, 'wb').write(struct.pack('<II', n, K.size) + b[8:o] + ji.tobytes() + b[o + n * 4:o2] + K.astype(np.uint16).tobytes())
