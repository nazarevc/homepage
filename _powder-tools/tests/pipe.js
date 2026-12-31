const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const mt of (process.argv[2] || '0').split(',')) {
    const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&ev=gifts&mt=' + mt, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
    const r = await p.evaluate(() => { const g = window.__game, C = g.course; g.start(); g.weather(0); g.goto(1900, 24); const log = [], airs = []; let last = '', dir = 1, wasG = true, maxH = 0, shots = [];
      g.bot(() => { const i = g.info(); const o = {}; const d = i.x - C.cx(i.s); if (i.s > 1975 && i.s < 2215) { if (i.grounded) { if (d > 6) dir = dir; o.sx = dir; } else { o.sx = i.airT > 0.15 && i.airT < 0.5 ? 1 : 0; } } else if (i.grounded) o.sx = Math.max(-1, Math.min(1, (C.cx(i.s + 18) - i.x) * 0.2 - i.hd * 1.5)); return o; });
      for (let n = 0; n < 60 * 40; n++) { g.tick(1 / 60, 1); const i = g.info(); const d = i.x - C.cx(i.s);
        if (!i.grounded) maxH = Math.max(maxH, i.h); if (i.grounded && !wasG) { airs.push([Math.round(i.s), +d.toFixed(1), +maxH.toFixed(1), +i.airT.toFixed(2)]); maxH = 0; dir = d > 0 ? -1 : 1; } wasG = i.grounded;
        if (!i.grounded && i.h > 3 && shots.length < 1 && i.s > 2000) { g.draw(); shots.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.8)); }
        if (n % 20 === 0 && i.s > 1950 && i.s < 2000) log.push([Math.round(i.s), +d.toFixed(1), Math.round(i.sp), i.grounded ? 'g' : 'a']);
        if (shots.length < 2 && shots.length === 1 && i.grounded && i.s > 2100) { g.draw(); shots.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.8)); }
        const t = document.getElementById('toast').textContent.slice(0, 30); if (t !== last) { last = t; log.push(t); } if (i.s > 2290) break; }
      window.__shots = shots; return [airs, log, g.info().wipes, g.info().score]; });
    console.log(mt, JSON.stringify(r)); const sh = await p.evaluate(() => window.__shots); sh.forEach((d, k) => require('fs').writeFileSync('pipe' + mt + '_' + k + '.jpg', Buffer.from(d.split(',')[1], 'base64'))); await p.close(); }
  await b.close();
})();
