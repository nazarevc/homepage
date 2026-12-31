const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game, C = g.course; g.mode('gifts'); g.view(1); g.start(); g.weather(0); g.goto(396 - 150, 24); const seen = {}; let shot = 0, bar = 0;
    g.bot(() => { const i = g.info(); const air = !i.grounded && i.airT > 0.15; return { sx: air ? (i.airT < 1.0 ? 1 : 0) : Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)), boost: air && i.airT < 1.6, grab: air && i.airT > 0.25 && i.airT < 1.6 }; });
    for (let n = 0; n < 1500; n++) { g.tick(1/60, 1); const i = g.info(); if (!shot && !i.grounded && i.airT > 0.9) { g.draw(); shot = 1; window.__sh = 1; break; } }
    return [g.info().airT, document.getElementById('toast').textContent]; });
  console.log(JSON.stringify(r)); await p.screenshot({ path: '/tmp/pt/sig.jpg', quality: 80, type: 'jpeg' });
  const r2 = await p.evaluate(() => { const g = window.__game; const out = []; let last = '', bars = [];
    for (let n = 0; n < 900; n++) { g.tick(1/60, 1); const c = document.getElementById('cnames').textContent + ' = ' + document.getElementById('csum').textContent; if (c !== last) { last = c; out.push(c); } if (n % 40 === 0) bars.push(document.getElementById('cbar').style.width); }
    return [out.slice(-6), bars.slice(0, 14), g.info().score, g.info().wipes]; });
  console.log(JSON.stringify(r2));
  await b.close();
})();
