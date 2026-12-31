const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 900, height: 600 }); p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => { if (m.text().startsWith('statue')) console.log(m.text()); });
  await p.goto('https://nazare.io/powder/?manual&mt=1&ev=race', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 5000));
  const d = await p.evaluate(() => { const g = window.__game; g.start(); g.weather(0); const out = [], ms = [];
    for (const k of [140, 200, 300, 300]) { const t0 = performance.now(); g.tick(1 / 60, k); g.draw(); const t1 = performance.now(); g.draw(); ms.push(Math.round(performance.now() - t1)); out.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.9)); } return [out, ms, JSON.stringify(g.renderInfo())]; });
  console.log(d[1], d[2]); d[0].forEach((u, i) => fs.writeFileSync(`/tmp/pt/riv_${i}.jpg`, Buffer.from(u.split(',')[1], 'base64'))); await b.close();
})();
