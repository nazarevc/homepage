const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 520, height: 520 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game; g.rider(0); g.mode('gifts'); g.start(); g.weather(0); g.goto(340, 26);
    g.bot(() => { const i = g.info(), a = i.airT; return { jump: i.s > 382 && i.s < 395, grab: !i.grounded && i.h > 1 && ((a > 0.5 && a < 0.62) || (a > 0.75 && a < 2.6)) }; });
    for (let n = 0; n < 500; n++) { g.tick(1/60, 1); const i = g.info(); if (!i.grounded && i.airT > 1.5) break; } g.close(3.2, 0.9, -2.6, 40); g.draw(); return document.getElementById('toast').textContent; });
  console.log(r); await p.screenshot({ path: '/tmp/pt/sig3.jpg', quality: 85, type: 'jpeg' }); await b.close();
})();
