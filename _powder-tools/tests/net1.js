const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=0&roomhost=localhost:8787', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  await p.evaluate(() => window.__game.join('solo' + (Date.now() % 1000))); await new Promise(r => setTimeout(r, 800)); await p.evaluate(() => window.__game.go()); await new Promise(r => setTimeout(r, 500));
  const r = await p.evaluate(() => { const g = window.__game, out = []; const C = g.course; g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) + 1.6 - i.x) * 0.15 - i.hd * 1.5)) }; }); for (let n = 0; n < 400; n++) { g.tick(1/30, 1); const i = g.info(); if (n > 118 && n < 140 || i.wipes) out.push([n, +i.s.toFixed(1), +i.x.toFixed(1), +i.y.toFixed(2), +i.h.toFixed(2), i.grounded, +i.airT.toFixed(2), i.yaw, i.pitch, +i.vy.toFixed(1), i.wipes]); if (i.wipes) break; } return out; });
  console.log(r.map(x => x.join(' ')).join('\n')); await b.close();
})();
