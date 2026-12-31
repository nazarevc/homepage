const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  for (const tuck of [0, 1]) console.log(await p.evaluate((tuck) => { const g = window.__game, o = []; g.start(); g.goto(1880, 25); g.bot(() => ({ sy: tuck && g.info().grounded ? -1 : 0 })); for (let n = 0; n < 1500 && g.info().s < 2300; n++) { g.tick(1 / 60, 1); if (n % 120 === 0) { const i = g.info(); o.push([Math.round(i.s), Math.round(i.pen), +i.sp.toFixed(0)]); } } return JSON.stringify([o, document.getElementById('toast').textContent]); }, tuck));
  const E = await p.evaluate(() => window.__game.course.eggs);
  await p.evaluate((S, X) => { const g = window.__game, C = g.course; g.start(); g.goto(1540, 18); g.bot(() => { const i = g.info(); return { sx: i.grounded ? Math.max(-1, Math.min(1, (X - C.cx(i.s) - 4 - i.off) * 0.2 - i.hd * 1.5)) : 0 }; }); for (let n = 0; n < 900; n++) { g.tick(1 / 60, 1); if (g.info().s > S - 24) break; } g.draw(); }, E.yeti[0], E.yeti[1]);
  await p.screenshot({ path: '/tmp/pt/egg-yeti.jpg', quality: 85, type: 'jpeg' });
  console.log(await p.evaluate(() => { const g = window.__game; g.tick(1 / 60, 120); const i = g.info(); return [i.got, i.wipes, Math.round(i.s)]; }));
  await b.close();
})();
