const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const scenes = { carveR: [300, 20, { sx: 1 }, 40], carveL: [620, 22, { sx: -1 }, 45], brake: [950, 20, { sy: 1 }, 40], tuck: [1420, 24, { sy: -1 }, 60], ride: [2440, 20, {}, 40] };
  for (const [vw, vh, tag, touch] of [[1280, 720, 'd', false], [390, 780, 'p', true]]) {
    const p = await b.newPage(); await p.setViewport({ width: vw, height: vh, deviceScaleFactor: touch ? 2 : 1, hasTouch: touch, isMobile: touch });
    p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
    await p.evaluate(() => { window.__game.tick(1 / 60, 30); window.__game.draw(); }); await p.screenshot({ path: `/tmp/pt/${tag}-ready.jpg`, quality: 80, type: 'jpeg' });
    for (const k of (process.argv[2] ? process.argv[2].split(',') : Object.keys(scenes))) {
      const [s, v, act, n] = scenes[k];
      await p.evaluate((s, v, act, n) => { const g = window.__game; if (g.state() !== 'play') g.start(); g.bot(() => ({})); g.goto(s - 60, v); g.tick(1 / 60, 150); g.bot(() => act); g.tick(1 / 60, n); g.draw(); }, s, v, act, n);
      await p.screenshot({ path: `/tmp/pt/${tag}-${k}.jpg`, quality: 80, type: 'jpeg' });
    }
    // an air with a grab off the first big ramp
    await p.evaluate(() => { const g = window.__game; g.bot(() => ({})); g.goto(340, 22); let f = 0; g.bot(() => { const i = g.info(); return { jump: i.s > 380 && i.s < 394, grab: !i.grounded && i.h > 1 }; }); for (let n = 0; n < 600; n++) { g.tick(1 / 60, 1); const i = g.info(); if (!i.grounded && i.h > 1) f++; if (f > 40) break; } g.draw(); });
    await p.screenshot({ path: `/tmp/pt/${tag}-air.jpg`, quality: 80, type: 'jpeg' });
    await p.close();
  }
  await b.close();
})();
