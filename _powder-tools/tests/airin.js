const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const mt of [0, 1, 2, 3]) { const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&ev=air&mt=' + mt, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 3500));
    const d = await p.evaluate(() => { const g = window.__game, out = []; g.start(); g.bot(() => ({}));
      for (let j = 0; j < 3; j++) { const i0 = g.info(); let air = 0, maxh = 0, first = -1; for (let k = 0; k < 90; k++) { g.tick(1 / 60, 1); const i = g.info(); if (!i.grounded) { air++; if (first < 0) first = k; maxh = Math.max(maxh, i.h); } }
        out.push('jump ' + j + ' start s ' + Math.round(i0.s) + ' h ' + i0.h.toFixed(2) + ' air ticks in first 90: ' + air + ' first ' + first + ' max h ' + maxh.toFixed(2));
        let n = 0; while (n++ < 3000) { g.tick(1 / 60, 1); if (g.info().s < i0.s - 50 || (g.info().s > i0.s + 420 && g.info().grounded)) break; } n = 0; while (n++ < 1500 && g.info().s > i0.s + 100) { g.tick(1 / 60, 1); if (n % 30 === 0) window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' })), window.dispatchEvent(new KeyboardEvent('keyup', { key: ' ' })); } }
      return out; });
    console.log('mt', mt, d.join('\n     ')); await p.close(); }
  await b.close();
})();
