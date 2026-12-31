const puppeteer = require('puppeteer-core');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (tag) => { const c = await b.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: 700, height: 500 }); p.on('console', m => { if (m.text().indexOf('statue') === 0) console.log(tag, m.text()); }); p.on('pageerror', e => console.log(tag, 'PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&mt=1&ev=race&roomhost=localhost:8787', { waitUntil: 'load' }); await W(2500); return p; };
  const A = await mk('A'), B = await mk('B'); await B.evaluate(() => window.__game.rider(1));
  await A.screenshot({ path: 'st50_0.jpg', type: 'jpeg', quality: 80 });
  await A.evaluate(() => window.__game.join('tests1')); await W(700); await B.evaluate(() => window.__game.join('tests1')); await W(1200);
  await A.evaluate(() => document.getElementById('go').click()); await W(800);
  const step = (p, n, inp) => p.evaluate((n, inp) => { const g = window.__game; g.bot(() => inp); for (let k = 0; k < n; k++) g.tick(1 / 60, 1); g.draw(); }, n, inp);
  await step(A, 30, {}); await step(B, 30, {}); await W(300); await step(A, 10, {}); await A.screenshot({ path: 'st50_1.jpg', type: 'jpeg', quality: 80 });
  // B crouches (jump held), A looks
  for (let i = 0; i < 28; i++) { await step(B, 10, { jump: true }); await step(A, 10, {}); await W(60); }
  await A.screenshot({ path: 'st50_2.jpg', type: 'jpeg', quality: 80 });
  // B lets go: ollie and grab
  for (let i = 0; i < 4; i++) { await step(B, 5, { grab: true, sx: 1 }); await step(A, 5, {}); await W(80); }
  await A.screenshot({ path: 'st50_3.jpg', type: 'jpeg', quality: 80 }); console.log(JSON.stringify(await A.evaluate(() => [window.__game.info().s, window.__game.rivXY()])), JSON.stringify(await B.evaluate(() => [window.__game.info().s, window.__game.info().grounded])));
  await b.close();
})();
