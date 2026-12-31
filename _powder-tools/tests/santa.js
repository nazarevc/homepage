const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 900, height: 700, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const shot = n => p.screenshot({ path: `/tmp/pt/s-${n}.jpg`, quality: 85, type: 'jpeg' });
  await p.evaluate(() => { const g = window.__game; g.tick(1/60, 40); g.draw(); }); await shot('ready');
  await p.evaluate(() => { const g = window.__game; document.getElementById('panel').hidden = true; g.start(); g.bot(() => ({})); g.goto(2440, 20); g.tick(1/60, 120); g.close(3.2, 1.3, 0.4, 30); }); await shot('front');
  await p.evaluate(() => { const g = window.__game; g.close(1.8, 1.5, 2.6, 30); }); await shot('q');
  await p.evaluate(() => { const g = window.__game; g.close(0.2, 2.2, 5.5, 30); g.tick(1/60,1); g.glance(); g.tick(1/60, 1); for (let i=0;i<40;i++){ g.tick(1/60,1); } g.draw(); }); await shot('playlook');
  await p.evaluate(() => { const g = window.__game; const c = [0.6, 1.9, 3.6]; for (let i=0;i<3;i++){ g.close(c[0],c[1],c[2],30); g.glance(); g.tick(1/60,1);} for (let i=0;i<30;i++){ g.close(c[0],c[1],c[2],30); g.tick(1/60,1);} g.close(c[0],c[1],c[2],30); }); await shot('lookclose');
  await b.close();
})();
