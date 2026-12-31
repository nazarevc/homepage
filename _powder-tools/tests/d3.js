const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 800, height: 500 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const out = await p.evaluate(() => { const g = window.__game, o = []; g.start(); g.bot(() => ({ sy: g.info().grounded ? -1 : 0 })); g.goto(1380, 26); let pr = '';
    for (let n = 0; n < 500; n++) { g.tick(1 / 60, 1); const i = g.info(), st = i.rail ? 'R' : i.grounded ? 'G' : 'A'; if (st !== pr || n % 12 === 0) o.push([st, +i.s.toFixed(1), +i.off.toFixed(1), +i.h.toFixed(1), +i.vy.toFixed(1), +i.sp.toFixed(1), +i.v.toFixed(1)]); pr = st; if (i.s > 1600) break; } return o; });
  console.log(JSON.stringify(out)); await b.close();
})();
