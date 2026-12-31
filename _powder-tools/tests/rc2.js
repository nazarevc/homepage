const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  await p.evaluate(() => { const g = window.__game; g.mode('race'); g.view(1); g.start(); g.bot(() => ({})); g.tick(1/60, 200); g.draw(); });
  await p.screenshot({ path: '/tmp/pt/rc2.jpg', quality: 80, type: 'jpeg' }); await b.close();
})();
