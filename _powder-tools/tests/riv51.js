const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 700, height: 500 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=1&ev=race', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game, C = g.course; g.start(); g.weather(0); const feed = []; let last = '', shots = [];
    g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; });
    for (let n = 0; n < 60 * 60 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); const R = g.rivXY()[0], i = g.info(); if (n % 90 === 0 && n > 300) g.goto(R[1] - 9, 22); const f = document.getElementById('feed').textContent; if (f !== last) { last = f; feed.push([Math.round(i.s), f]); }
      if (n > 400 && R[3] && R[4] > 0.3 && Math.abs(R[1] - i.s) < 14 && i.s < R[1]) { shots.push([n, R[3]]); if (shots.length === 1) { g.draw(); window.__shot = document.querySelector('canvas').toDataURL('image/jpeg', 0.8); } if (shots.length > 40) break; } }
    return [feed, shots.length, shots[0], g.riv()]; });
  console.log(JSON.stringify(r)); const d = await p.evaluate(() => window.__shot || ''); if (d) require('fs').writeFileSync('riv51.jpg', Buffer.from(d.split(',')[1], 'base64'));
  await b.close();
})();
