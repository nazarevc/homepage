const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 700, height: 700, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => (m.type() === 'error' || m.type() === 'warning') && console.log('CONSOLE', m.text().slice(0, 300)));
  const R = +(process.argv[2] || 0);
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  await p.evaluate((R) => { const g = window.__game; document.getElementById('panel').hidden = true; g.rider(R); g.view(1); g.start(); g.bot(() => ({})); g.goto(2440, 20); g.tick(1/60, 120); }, R);
  const shot = async (n) => p.screenshot({ path: `/tmp/pt/m-${n}.jpg`, quality: 85, type: 'jpeg' });
  await p.evaluate(() => { const g = window.__game; g.tick(1/60, 2); g.close(3.0, 1.5, -1.2, 32); }); await shot('a');
  await p.evaluate(() => { const g = window.__game; const c = [0.5, 1.9, 3.8]; for (let k=0;k<35;k++){ g.close(c[0],c[1],c[2],32); g.glance(); g.tick(1/60,1);} g.close(c[0],c[1],c[2],32); }); await shot('b');
  await p.evaluate(() => { const g = window.__game; g.bot(() => ({ sx: 1 })); g.tick(1/60, 40); g.close(-3, 1.4, -1.5, 32); }); await shot('c');
  await p.evaluate(() => { const g = window.__game; g.bot(() => ({ sy: -1 })); g.tick(1/60, 50); g.close(3, 1.2, 1.5, 32); }); await shot('d');
  await b.close();
})();
