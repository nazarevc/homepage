const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto((process.argv[2] || 'http://localhost:8765') + '/powder/?manual&ev=race&mt=1&pv=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game, C = g.course; const btn = document.querySelector('#modes button').textContent; g.start(); g.weather(0); let n = 0; const shots = [], at = [100, 500, 900, 1500, 2300, 3000, 3900, 4250], tl = [];
    g.bot(() => { const i = g.info(); return { sx: i.grounded ? Math.max(-1, Math.min(1, (C.cx(i.s + 18) - i.x) * 0.2 - i.hd * 1.5)) : 0, boost: i.grounded && n % 300 < 120 }; });
    for (; n < 60 * 150 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); if (at.indexOf(n) >= 0) { g.draw(); shots.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.8)); tl.push(document.getElementById('toast').textContent + '@' + Math.round(g.info().s) + ' ' + document.getElementById('place').textContent); } }
    for (let k = 0; k < 60 * 40 && document.getElementById('panel').hidden; k++) g.tick(1 / 60, 1);
    window.__shots = shots; return [btn, g.state(), n, tl, document.getElementById('sheet').innerText, document.getElementById('title').textContent, g.renderInfo()]; });
  console.log(JSON.stringify(r)); const d = await p.evaluate(() => window.__shots); d.forEach((u, i) => require('fs').writeFileSync('bx' + i + '.jpg', Buffer.from(u.split(',')[1], 'base64'))); await b.close();
})();
