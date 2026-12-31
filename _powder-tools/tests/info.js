const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual' + (process.argv[2] || ''), { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const out = await p.evaluate(() => { const g = window.__game, o = []; g.start(); g.bot(() => ({})); for (const s of [300, 1000, 1600, 2500]) { g.goto(s, 20); g.tick(1 / 60, 5); g.draw(); const r = g.renderInfo(); o.push([s, r.calls, r.triangles]); } return o; });
  console.log(JSON.stringify(out)); await b.close();
})();
