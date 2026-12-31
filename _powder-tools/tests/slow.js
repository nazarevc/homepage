const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2000));
  const r = await p.evaluate(() => { const g = window.__game; g.start(); g.bot(() => ({})); g.goto(340, 26); g.bot(() => { const i = g.info(); return { jump: i.s > 382 && i.s < 395 }; });
    let fr = 0, t0 = null, maxH = 0, st = null; for (let n = 0; n < 900; n++) { g.tick(1/60, 1); const i = g.info(); if (!i.grounded) { if (t0 === null) { t0 = i.time; } fr++; maxH = Math.max(maxH, i.h); st = i; } else if (t0 !== null && fr > 30) { return { wallSeconds: +(fr / 60).toFixed(2), clock: +(i.time - t0).toFixed(2), airT: +st.airT.toFixed(2), maxH: +maxH.toFixed(1), wipes: i.wipes }; } } return 'no landing'; });
  console.log(JSON.stringify(r)); await b.close();
})();
