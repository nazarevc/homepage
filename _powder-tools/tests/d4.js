const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 800, height: 500 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const out = await p.evaluate(() => { const g = window.__game, C = g.course, o = []; g.start();
    g.bot(() => { const i = g.info(); let target = 0; for (const q of C.solids) { const ds = q.s - i.s; if (ds > 0 && ds < 45 && Math.abs(q.off - target) < q.r + 1.6) target = q.off > 0 ? q.off - q.r - 3 : q.off + q.r + 3; } return { sx: i.grounded ? Math.max(-1, Math.min(1, (target - i.off) * 0.25 - i.hd * 1.5)) : 0, sy: i.grounded ? -1 : 0 }; });
    let pr = g.info(), st = x => x.rail ? 'R' : x.grounded ? 'G' : 'A';
    for (let n = 0; n < 60 * 300 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); const i = g.info(); if (i.vy - pr.vy > 5) o.push([st(pr) + '>' + st(i), +pr.s.toFixed(1), +pr.off.toFixed(1), +pr.h.toFixed(2), +pr.vy.toFixed(1), +i.vy.toFixed(1), +i.h.toFixed(2), +i.sp.toFixed(1)]); pr = i; } return o; });
  console.log(JSON.stringify(out)); await b.close();
})();
