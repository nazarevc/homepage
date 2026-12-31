const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const steer = `const C = g.course; g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; });`;
  let r = await p.evaluate((steer) => { const g = window.__game; g.mode('race'); g.view(1); g.start(); g.weather(0); eval(steer); let n = 0; while (g.state() === 'play' && n++ < 9000) g.tick(1/60, 1); n = 0; while (document.getElementById('panel').hidden && n++ < 4000) g.tick(1/60, 1); return [g.info().time, g.ghost(), [...document.querySelectorAll('#sheet div')].map(d => d.textContent).join(' | ')]; }, steer);
  console.log(JSON.stringify(r));
  r = await p.evaluate((steer) => { const g = window.__game; g.start(); g.weather(2); eval(steer); g.tick(1/60, 400); g.draw(); return [g.ghost(), g.info().s]; }, steer); console.log(JSON.stringify(r));
  await p.screenshot({ path: '/tmp/pt/gh-fog.jpg', quality: 80, type: 'jpeg' });
  r = await p.evaluate(() => { const g = window.__game; g.weather(1); g.tick(1/60, 200); g.draw(); return g.info().s; });
  await p.screenshot({ path: '/tmp/pt/gh-snow.jpg', quality: 80, type: 'jpeg' });
  r = await p.evaluate(() => { const g = window.__game; g.weather(0); g.bot(() => ({ sx: 1 })); let n = 0; while (g.info().tumble <= 0 && n++ < 2000) g.tick(1/60, 1); g.tick(1/60, 14); g.draw(); return [n, g.info().wipes]; }); console.log(JSON.stringify(r));
  await p.screenshot({ path: '/tmp/pt/gh-crash.jpg', quality: 80, type: 'jpeg' });
  await b.close();
})();
