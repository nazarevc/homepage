const puppeteer = require('puppeteer-core');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const base = process.argv[2];
  for (const q of ['ev=race&mt=2', 'school=1&mt=0&ev=gifts']) {
    const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 }); p.on('pageerror', e => console.log('PAGEERR', q, e.message));
    await p.goto(base + '/powder/?manual&' + q, { waitUntil: 'load' }); await W(2500); if (!p.url().includes('manual')) { await p.goto(p.url() + '&manual', { waitUntil: 'load' }); await W(2500); }
    const st = () => p.evaluate(() => [window.__game.state(), document.getElementById('panel').hidden, document.getElementById('exit').hidden, document.getElementById('go').textContent, document.getElementById('lesson').hidden]);
    const a = await st(); await p.evaluate(() => { const g = window.__game; document.getElementById('go').click(); for (let n = 0; n < 240; n++) g.tick(1 / 60, 1); g.draw(); }); const c = await st();
    if (q === 'ev=race&mt=0') await p.screenshot({ path: 'exit1.jpg', type: 'jpeg', quality: 75 });
    await p.click('#exit'); await p.evaluate(() => { const g = window.__game; g.tick(1 / 60, 1); g.draw(); }); const d = await st();
    await p.evaluate(() => { const g = window.__game; document.getElementById('go').click(); for (let n = 0; n < 120; n++) g.tick(1 / 60, 1); }); const e = await st();
    await p.keyboard.press('Escape'); const f = await st(); console.log(q, JSON.stringify([a, c, d, e, f])); await p.close();
  }
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 }); p.on('pageerror', e => console.log('PAGEERR sleigh', e.message));
  await p.goto(base + '/sleigh/?manual=1', { waitUntil: 'load' }); await W(1500);
  const st = () => p.evaluate(() => [document.getElementById('panel').hidden, document.getElementById('exit').hidden, document.getElementById('back').hidden, document.getElementById('title').textContent, document.getElementById('go').textContent]);
  const a = await st(); await p.keyboard.press('Space'); await W(1500); const c = await st(); console.log(JSON.stringify([a, c])); await p.screenshot({ path: 'exit2.jpg', type: 'jpeg', quality: 75 });
  await p.click('#exit'); await W(300); const d = await st(); await W(900); await p.keyboard.press('Space'); await W(800); const e = await st(); await p.keyboard.press('Escape'); await W(200); const f = await st();
  console.log('sleigh', JSON.stringify([a, c, d, e, f]), p.url()); await b.close();
})();
