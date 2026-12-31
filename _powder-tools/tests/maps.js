const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const out = [];
  for (const mt of [0, 1, 2, 3]) { const p = await b.newPage(); await p.goto('http://localhost:8765/powder/?manual&ev=gifts&mt=' + mt, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2000));
    out.push(await p.evaluate(() => { const C = window.__game.course, pts = []; for (let s = 0; s <= 2900; s += 10) pts.push([s, C.cx(s), C.width(s), C.ground(C.cx(s), s)]); return { pts, secs: C.secs, walls: C.walls, pipe: C.pipe, gaps: C.gaps.map(g => [g.s, g.name]), lanes: C.lanes.map((L, i) => ({ n: L.name, w: L.w, p: (() => { const a = []; for (let s = L.s0; s <= L.s1; s += 10) a.push([s, C.cx(s) + C.LO(i, s)]); return a; })() })) }; })); await p.close(); }
  fs.writeFileSync('/tmp/pt/maps.json', JSON.stringify(out)); await b.close();
})();
