const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&ev=gifts&mt=0', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game, C = g.course, out = [];
    for (const [name, rel, wind] of [['no jump', 0, 0], ['early', 380, 0], ['lip', 393.5, 0], ['lip+wind', 393.5, 1]]) { g.start(); g.weather(0); g.goto(330, 24); let maxH = 0, maxYaw = 0, air = 0, feed = '', n = 0, t0 = 0;
      g.bot(() => { const i = g.info(); const o = {}; if (rel && i.grounded && i.s > rel - 14 && i.s < rel) { o.jump = true; if (wind) o.sx = 1; } if (!i.grounded && wind && i.airT < 1.0) o.sx = 1; if (!i.grounded && !wind && rel === 393.5 && i.airT < 1.0) o.sx = 1; return o; });
      for (; n < 400; n++) { g.tick(1 / 60, 1); const i = g.info(); if (!i.grounded) { maxH = Math.max(maxH, i.h); air = i.airT; } const f = document.getElementById('feed').textContent; if (f && !feed) feed = f; if (i.grounded && air > 0.5) break; }
      out.push([name, +maxH.toFixed(1), +air.toFixed(2), feed, document.getElementById('toast').textContent.slice(0, 20), document.getElementById('chain') ? document.getElementById('chain').textContent.slice(0, 40) : '']); }
    return out; });
  console.log(JSON.stringify(r)); await b.close();
})();
