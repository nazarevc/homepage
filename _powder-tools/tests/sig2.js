const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=0&ev=gifts', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game; g.mode('gifts'); g.start(); g.weather(0); g.goto(340, 26); const out = []; let last = '';
    g.bot(() => { const i = g.info(), a = i.airT; return { jump: i.s > 382 && i.s < 395, grab: !i.grounded && i.h > 1 && ((a > 0.5 && a < 0.62) || (a > 0.75 && a < 2.2)) }; });
    for (let n = 0; n < 500; n++) { g.tick(1/60, 1); const c = document.getElementById('toast').textContent + ' | ' + document.getElementById('cnames').textContent; if (c !== last) { last = c; out.push(c); } } return out; });
  console.log(JSON.stringify(r)); await b.close();
})();
