const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 800, height: 500 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 1500));
  const out = await p.evaluate(() => {
    const g = window.__game, C = g.course; g.start(); let ev = [], prev = g.info();
    g.bot(() => { const i = g.info(); let target = 0; for (const o of C.solids) { const ds = o.s - i.s; if (ds > 0 && ds < 45 && Math.abs(o.off - target) < o.r + 1.6) target = o.off > 0 ? o.off - o.r - 3 : o.off + o.r + 3; } return { sx: Math.max(-1, Math.min(1, (target - i.off) * 0.25 - i.hd * 1.5)) }; });
    for (let n = 0; n < 60 * 400 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); const i = g.info(); if (i.wipes > prev.wipes) ev.push({ s: Math.round(i.s), off: +i.off.toFixed(1), y: +i.h.toFixed(2), prevGrounded: prev.grounded, prevRail: prev.rail, prevAirT: +prev.airT.toFixed(2), yaw: prev.yaw, pitch: prev.pitch, psp: +prev.sp.toFixed(1), toast: document.getElementById('toast').textContent, near: C.solids.filter(o => Math.abs(o.s - i.s) < 4).map(o => [o.kind, o.s, o.off]) }); prev = i; }
    return ev;
  });
  console.log(JSON.stringify(out, null, 0)); await b.close();
})();
