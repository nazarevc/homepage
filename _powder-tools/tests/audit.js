const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const q of (process.argv[2] || 'ev=gifts&mt=0').split(',')) {
    const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2000));
    const r = await p.evaluate(() => { const C = window.__game.course, out = [], f = n => +n.toFixed(1);
      const K = C.kickers, R = C.rails, S = C.solids, G = C.gifts, P = C.pads;
      const inK = (x, s, m) => K.find(k => s > k.s0 - (m||0) && s < k.s1 + (m||0) && Math.abs(x - C.cx(s) - k.off) < k.w / 2 + (m||0));
      S.forEach(o => { const e = C.edge(o.x, o.s); const k = inK(o.x, o.s, o.r); if (k) out.push(['solid in kicker', o.kind, o.s, f(o.off), 'k' + k.s1]);
        if (e > -0.5 && o.kind !== 'tree') out.push(['solid at/over edge', o.kind, f(o.s), f(o.off), f(e)]);
        const land = K.find(k => o.s > k.s1 && o.s < k.s1 + 12 + k.h * 9 && Math.abs(o.x - C.cx(o.s) - k.off) < Math.min(k.w / 2, 6) + o.r); if (land) out.push(['solid in landing', o.kind, f(o.s), f(o.off), 'k' + land.s1 + ' h' + f(land.h)]);
        R.forEach(r => { if (o.s > r.s0 - 2 && o.s < r.s1 + 6 && Math.abs(o.x - C.railX(r, Math.max(r.s0, Math.min(r.s1, o.s)))) < o.r + 1.2) out.push(['solid on rail', o.kind, f(o.s), f(o.off), 'r' + r.s0]); });
        P.forEach(q => { if (Math.abs(o.s - q.s) < 4 && Math.abs(o.off - q.off) < o.r + 1.5) out.push(['solid on pad', o.kind, f(o.s), f(o.off)]); });
        S.forEach(o2 => { if (o2 !== o && o2.s >= o.s && Math.hypot(o2.s - o.s, o2.x - o.x) < (o.r + o2.r) * 0.6 && !(o.kind==='tree'&&o2.kind==='tree')) out.push(['solids overlap', o.kind, f(o.s), f(o.off), o2.kind, f(o2.s), f(o2.off)]); });
        const sl = Math.abs(C.base(o.x + 1, o.s) - C.base(o.x - 1, o.s)) / 2; if (sl > 0.5) out.push(['solid on side slope', o.kind, f(o.s), f(o.off), f(sl)]); });
      K.forEach((k, i) => { [-1, 1].forEach(sd => { const x = C.cx(k.s1) + k.off + sd * k.w / 2; const e = C.edge(x, k.s1); if (k.w < 30 && e > -0.5) out.push(['kicker over edge', k.s1, f(k.off), 'w' + k.w, f(e)]); });
        K.forEach((k2, j) => { if (j > i && k.s0 < k2.s1 && k2.s0 < k.s1 && Math.abs(k.off - k2.off) < (Math.min(k.w, 30) + Math.min(k2.w, 30)) / 2 && !(k.w>30&&k2.w>30)) out.push(['kickers overlap', k.s1, f(k.off), 'w' + k.w, k2.s1, f(k2.off), 'w' + k2.w]); });
        const sl = Math.abs(C.base(C.cx(k.s1) + k.off + Math.min(k.w,20)/2, k.s1) - C.base(C.cx(k.s1) + k.off - Math.min(k.w,20)/2, k.s1)); if (sl > 1) out.push(['kicker on side slope', k.s1, f(k.off), f(sl)]);
        const b0 = C.cx(k.s1 + 1) - C.cx(k.s1 - 1); if (Math.abs(b0) > 0.5) out.push(['kicker on bend', k.s1, f(b0 / 2)]); });
      R.forEach((r, i) => { let bur = 0, hi = 0, off = 0, ink = 0; for (let s = r.s0; s <= r.s1; s += 1) { const x = C.railX(r, s), y = C.railY(r, s), g = C.ground(x, s); if (y < g - 0.05) bur++; hi = Math.max(hi, y - g); if (C.edge(x, s) > -0.8) off++; if (inK(x, s)) ink++; }
        if (bur) out.push(['rail buried m', r.s0, f(r.off0), bur]); if (hi > 5.5) out.push(['rail very high', r.s0, f(r.off0), f(hi)]); if (off) out.push(['rail at/over edge m', r.s0, f(r.off0), off]); if (ink) out.push(['rail through kicker m', r.s0, f(r.off0), ink]);
        R.forEach((r2, j) => { if (j > i) for (let s = Math.max(r.s0, r2.s0); s <= Math.min(r.s1, r2.s1); s += 2) if (Math.abs(C.railX(r, s) - C.railX(r2, s)) < 2.2) { out.push(['rails clash', r.s0, f(r.off0), r2.s0, f(r2.off0), 'at ' + s]); break; } }); });
      let under = 0, offp = 0, dup = 0, inS = 0, high = 0; const ex = [];
      G.forEach((g, i) => { const gr = C.ground(g.x, g.s); if (g.y < gr + 0.45) { under++; ex.push(['gift low', f(g.s), f(g.off), f(g.y - gr)]); } if (g.y > gr + 9) { high++; ex.push(['gift high', f(g.s), f(g.off), f(g.y - gr)]); } if (C.edge(g.x, g.s) > 0) { offp++; ex.push(['gift off piste', f(g.s), f(g.off)]); }
        S.forEach(o => { if (Math.hypot(o.s - g.s, o.x - g.x) < o.r + 0.6 && g.y - gr < 3) { inS++; ex.push(['gift in solid', o.kind, f(g.s), f(g.off)]); } });
        G.forEach((g2, j) => { if (j > i && Math.hypot(g2.s - g.s, g2.x - g.x, g2.y - g.y) < 1.2) { dup++; ex.push(['gift dup', f(g.s), f(g.off)]); } }); });
      P.forEach(q => { const x = C.cx(q.s) + q.off; if (C.edge(x, q.s) > -1.5) out.push(['pad at edge', q.s, f(q.off)]); if (inK(x, q.s, 1)) out.push(['pad in kicker', q.s]); });
      return { n: [K.length, R.length, S.length, G.length, P.length], out: out.concat(ex.slice(0, 40)), gifts: { under, high, offp, dup, inS } }; });
    console.log('==', q, JSON.stringify(r.n), JSON.stringify(r.gifts)); r.out.forEach(o => console.log('  ' + o.join(' '))); await p.close(); }
  await b.close();
})();
