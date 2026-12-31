const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  await p.evaluate(() => { const g = window.__game; g.start(); g.bot(() => ({})); g.goto(250, 22); });
  for (let i = 0; i < 4; i++) { await p.evaluate((i) => { const g = window.__game; g.view(i); g.bot(() => ({ sx: i === 3 ? 0.8 : 0 })); g.tick(1/60, 70); g.draw(); }, i); await p.screenshot({ path: `/tmp/pt/v${i}.jpg`, quality: 80, type: 'jpeg' }); }
  // pov in the air off the first ramp
  await p.evaluate(() => { const g = window.__game; g.bot(() => ({})); g.goto(360, 24); for (let n = 0; n < 400; n++) { g.tick(1/60, 1); const i = g.info(); if (!i.grounded && i.h > 3) break; } g.draw(); }); await p.screenshot({ path: '/tmp/pt/v4.jpg', quality: 80, type: 'jpeg' });
  await b.close();
})();
