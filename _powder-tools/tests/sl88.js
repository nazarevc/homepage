const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&ev=slope&mt=1&pv=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game; g.start(); g.weather(0); let n = 0, air = null; const airs = [], shots = [];
    g.bot(() => { const i = g.info(); return { sx: i.grounded ? Math.max(-1, Math.min(1, (0 - i.x) * 0.2 - i.hd * 1.5)) : 0 }; });
    for (; n < 60 * 90 && !g.ev().phase; n++) { g.tick(1 / 60, 1); const i = g.info(); if (!shots.length && i.s > 492) { g.draw(); shots.push(document.querySelector("canvas").toDataURL("image/jpeg", 0.8)); }
      if (!i.grounded && !i.rail && i.s > 500) { if (!air) air = { s0: Math.round(i.s), sp: +i.sp.toFixed(1), h: 0, t: 0, y0: i.y, up: 0 }; air.h = Math.max(air.h, i.h); air.up = Math.max(air.up, i.y - air.y0); air.t = i.airT; if (air.t > 1.2 && air.t < 1.22 && shots.length < 4 && shots.length > 0) { g.draw(); shots.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.8)); } }
      else if (air) { air.s1 = Math.round(i.s); air.w = i.wipes; if (air.t > 0.5) airs.push(air); air = null; } }
    window.__shots = shots; return [airs, g.ev().res, g.info().s]; });
  console.log(JSON.stringify(r)); const d = await p.evaluate(() => window.__shots); d.forEach((u, i) => require('fs').writeFileSync('sl' + i + '.jpg', Buffer.from(u.split(',')[1], 'base64'))); await b.close();
})();
