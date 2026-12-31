const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const shot = n => p.screenshot({ path: `/tmp/pt/egg-${n}.jpg`, quality: 80, type: 'jpeg' });
  const steerTo = (S, X, from, v, stopBefore) => p.evaluate((S, X, from, v, stopBefore) => { const g = window.__game, C = g.course; if (g.state() !== 'play') g.start(); g.goto(from, v);
    g.bot(() => { const i = g.info(); const tx = X - C.cx(i.s); return { sx: i.grounded ? Math.max(-1, Math.min(1, (tx - i.off) * 0.2 - i.hd * 1.5)) : 0 }; });
    for (let n = 0; n < 900; n++) { g.tick(1 / 60, 1); if (g.info().s > S - stopBefore) break; } g.draw(); const i = g.info(); return [i.got, Math.round(i.s), +i.off.toFixed(1), i.score, document.getElementById('toast').textContent]; }, S, X, from, v, stopBefore);
  const E = await p.evaluate(() => window.__game.course.eggs);
  console.log(await steerTo(E.gold[0], E.gold[1], 20, 9, 14)); await shot('gold');
  console.log(await steerTo(E.gold[0], E.gold[1], 20, 9, -6));
  console.log(await steerTo(E.yeti[0], E.yeti[1], 1560, 18, 22)); await shot('yeti');
  console.log(await steerTo(E.yeti[0], E.yeti[1], 1560, 18, -6));
  console.log(await p.evaluate(() => { const g = window.__game; g.goto(1895, 24); g.bot(() => ({})); g.tick(1 / 60, 150); g.draw(); const i = g.info(); return [i.got, Math.round(i.s), document.getElementById('toast').textContent]; })); await shot('penguin');
  console.log(await p.evaluate(() => { const g = window.__game; g.bot(() => ({ sy: g.info().grounded ? -1 : 0 })); for (let n = 0; n < 1500 && g.info().s < 2300; n++) g.tick(1 / 60, 1); const i = g.info(); return [i.got, Math.round(i.s), i.score, document.getElementById('toast').textContent]; }));
  // the sleigh over the moon: step the clock on the start screen until it is in view
  await p.reload({ waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  await p.evaluate(() => { document.getElementById('panel').hidden = true; const g = window.__game; g.tick(0.05, 62); g.draw(); }); await shot('sleigh');
  await b.close();
})();
