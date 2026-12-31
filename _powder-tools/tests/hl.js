const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 420, height: 700 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('nz-powder-rider', '1'); } catch (e) {} });
  await p.goto('http://localhost:8765/powder/?manual&mt=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 5000));
  const out = await p.evaluate(() => { const g = window.__game, o = []; document.querySelector('#dance').click(); for (let i = 0; i < 10; i++) { g.tick(1 / 60, 66); g.draw(); o.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.9)); } return o; });
  out.forEach((u, i) => fs.writeFileSync(`/tmp/pt/hl_${i}.jpg`, Buffer.from(u.split(',')[1], 'base64'))); await b.close();
})();
