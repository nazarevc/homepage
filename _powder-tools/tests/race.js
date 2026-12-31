const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const shot = n => p.screenshot({ path: `/tmp/pt/rc-${n}.jpg`, quality: 80, type: 'jpeg' });
  await shot('panel');
  let r = await p.evaluate(() => { const g = window.__game; g.mode('race'); g.view(1); g.start(); g.bot(() => ({})); g.tick(1/60, 240); g.draw(); return [g.info().s, g.riv(), document.getElementById('place').textContent]; });
  console.log(JSON.stringify(r)); await shot('start');
  r = await p.evaluate(() => { const g = window.__game; let n = 0; const C = g.course; g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; }); while (g.state() === 'play' && n++ < 9000) g.tick(1/60, 1); const i = g.info(); g.tick(1/60, 30); g.draw(); return [n, i.time, i.wipes, g.riv(), document.getElementById('toast').textContent]; });
  console.log(JSON.stringify(r)); await shot('finish');
  r = await p.evaluate(() => { const g = window.__game; let n = 0; while (document.getElementById('panel').hidden && n++ < 3000) g.tick(1/60, 1); return [...document.querySelectorAll('#sheet div')].map(d => d.textContent).join(' | '); });
  console.log(r);
  // big air
  r = await p.evaluate(() => { const g = window.__game; g.mode('air'); g.start(); const C = g.course; g.bot(() => { const i = g.info(), e = g.ev(), G = C.gaps[Math.min(2, e.i)]; return { sx: Math.max(-1, Math.min(1, i.grounded ? (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5 : (i.airT > 0.3 && i.airT < 1.1 ? 1 : 0))), jump: i.s > G.s - 14 && i.s < G.s - 1, grab: !i.grounded && i.h > 2 && i.airT < 1.5 }; });
    let n = 0, mid = false; while (g.state() === 'play' && n++ < 6000) { g.tick(1/60, 1); if (!mid && g.ev().i === 1 && g.info().s > C.gaps[1].s - 60) { mid = true; g.draw(); break; } } return [n, g.ev(), g.info().score]; });
  console.log(JSON.stringify(r)); await shot('air');
  r = await p.evaluate(() => { const g = window.__game; let n = 0; while (g.state() === 'play' && n++ < 6000) g.tick(1/60, 1); n = 0; while (document.getElementById('panel').hidden && n++ < 4000) g.tick(1/60, 1); return [g.ev().res, document.getElementById('title').textContent, [...document.querySelectorAll('#sheet div')].map(d => d.textContent).join(' | ')]; });
  console.log(JSON.stringify(r)); await shot('airsheet');
  await b.close();
})();
