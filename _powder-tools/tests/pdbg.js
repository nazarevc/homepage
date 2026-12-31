const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&ev=pipe&mt=0&pv=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game; g.start(); g.weather(0); let n = 0, side = 1, wasG = true; const log = [];
    g.bot(() => { const i = g.info(), o = {}; if (i.grounded) { if (!wasG) side = -side; o.sx = side; } wasG = i.grounded; return o; });
    for (; n < 60 * 45 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); const i = g.info(); if (n % 20 === 0) log.push([Math.round(i.s), +i.off.toFixed(1), +i.sp.toFixed(1), +i.v.toFixed(1), +i.hd.toFixed(2), i.grounded ? 1 : 0, +i.h.toFixed(1)].join(' ')); }
    return log; });
  console.log(r.join('\n')); await b.close();
})();
