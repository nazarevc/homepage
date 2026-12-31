const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=0', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game, C = g.course; g.mode('race'); g.view(1); g.start(); g.weather(0);
    g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; });
    g.tick(1/60, 2400); g.draw(); const h1 = document.getElementById('map').hidden; return [h1, g.info().s, g.riv().map(x => x[1])]; });
  console.log(JSON.stringify(r)); await p.screenshot({ path: '/tmp/pt/map.jpg', quality: 80, type: 'jpeg', clip: { x: 0, y: 0, width: 390, height: 420 } });
  const r2 = await p.evaluate(() => { const g = window.__game; g.goto(g.course.FINISH - 30, 20); let n = 0; while (g.state() === 'play' && n++ < 600) g.tick(1/60, 1); return document.getElementById('map').hidden; });
  console.log(r2); await b.close();
})();
