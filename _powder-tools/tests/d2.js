const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 800, height: 500 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const out = await p.evaluate(() => { const g = window.__game, o = []; g.start(); g.bot(() => ({})); g.goto(890, 20); const f = () => { const i = g.info(); o.push([Math.round(i.s), +i.off.toFixed(1), +i.hd.toFixed(2), +i.sp.toFixed(1), i.grounded ? 1 : 0, +i.brk.toFixed(1), i.wipes]); };
    for (let n = 0; n < 15; n++) { g.tick(1 / 60, 10); f(); } g.bot(() => ({ sy: 1 })); for (let n = 0; n < 12; n++) { g.tick(1 / 60, 10); f(); } return o; });
  console.log(JSON.stringify(out)); await b.close();
})();
