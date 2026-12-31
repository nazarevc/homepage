const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const q = process.argv[2] || 'ev=pipe&mt=0', lazy = process.argv[3] === 'lazy';
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate((lazy, slope) => { const g = window.__game, C = g.course; g.start(); g.weather(0); let n = 0, side = 1, wasG = true, maxSp = 0; const shots = [], log = [];
    g.bot(() => { const i = g.info(), o = {};
      if (slope) { o.sx = i.grounded ? Math.max(-1, Math.min(1, (0 - i.x) * 0.2 - i.hd * 1.5)) : 0; if (!i.grounded && !i.rail && !lazy) { if (i.h > 2 && i.airT < 0.8) o.sx = 1; o.grab = i.h > 1.5 && i.airT > 0.2 && i.airT < 1.0; if (i.airT > 0.3) o.gdir = ['l','r','u','d',null][Math.floor(i.s / 160) % 5]; } return o; }
      if (i.grounded) { if (!wasG) side = -side; o.sx = side * (lazy ? 0.6 : 1); } else if (!lazy) { if (i.airT > 0.15 && i.airT < 0.55) o.sx = side; o.grab = i.airT > 0.25 && i.airT < 1.2; o.gdir = ['l','r','u','d',null][Math.floor(i.s / 70) % 5]; }
      wasG = i.grounded; return o; });
    for (; n < 60 * 400 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); const e = g.ev(); if (e.phase === 'wait' && n % 90 === 0) { log.push(document.getElementById('toast').textContent); g.tap(); } const i = g.info(); maxSp = Math.max(maxSp, i.sp);
      if (shots.length < 6 && e.i === 0 && !e.phase && n % 240 === 200) { g.draw(); shots.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.8)); } }
    for (let k = 0; k < 60 * 40 && g.state() !== 'over' && document.getElementById('panel').hidden; k++) g.tick(1 / 60, 1);
    window.__shots = shots; return [g.state(), n, Math.round(maxSp * 3.6), g.ev().res, log, document.getElementById('sheet').innerText, document.getElementById('title').textContent, [].map.call(document.querySelectorAll('#board li'), l => l.innerText).join(' | '), document.getElementById('medals').textContent, g.renderInfo()]; }, lazy, q.indexOf('slope') >= 0);
  console.log(JSON.stringify(r, null, 0)); const d = await p.evaluate(() => window.__shots); d.forEach((u, i) => require('fs').writeFileSync('j_' + q.replace(/\W/g, '') + i + '.jpg', Buffer.from(u.split(',')[1], 'base64'))); await b.close();
})();
