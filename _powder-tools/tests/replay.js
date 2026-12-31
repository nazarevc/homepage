const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const shot = n => p.screenshot({ path: `/tmp/pt/rp-${n}.jpg`, quality: 80, type: 'jpeg' });
  // two big airs, with the air zoom seen mid-flight
  let r = await p.evaluate(() => { const g = window.__game; g.rider(1); g.view(1); g.start(); const out = [];
    for (const [s0, lip] of [[340, 396], [1240, 1296]]) { g.bot(() => ({})); g.goto(s0, 26); g.bot(() => { const i = g.info(); return { jump: i.s > lip - 14 && i.s < lip - 1, grab: !i.grounded && i.h > 1.5 && i.airT < 1.4 }; });
      let mid = false; for (let n = 0; n < 700; n++) { g.tick(1/60, 1); const i = g.info(); if (!mid && !i.grounded && i.airT > 1.0) { mid = true; g.draw(); out.push('mid'); break; } } if (s0 === 340) break; }
    return out; });
  await shot('air');
  r = await p.evaluate(() => { const g = window.__game; g.tick(1/60, 200);
    g.bot(() => ({})); g.goto(1240, 26); g.bot(() => { const i = g.info(); return { jump: i.s > 1282 && i.s < 1295, sx: !i.grounded && i.h > 1.5 && i.airT < 0.8 ? 1 : 0 }; }); g.tick(1/60, 420);
    const c1 = g.clips(), w = g.info().wipes; g.bot(() => ({})); g.goto(g.course.FINISH - 40, 20); let n = 0; while (g.state() !== 'done' && n++ < 600) g.tick(1/60, 1);
    n = 0; while (!g.rp() && n++ < 400) g.tick(1/60, 1); g.tick(1/60, 60); g.draw(); return { c1, w, rp: g.rp(), state: g.state(), toast: document.getElementById('toast').textContent }; });
  console.log(JSON.stringify(r)); await shot('1');
  r = await p.evaluate(() => { const g = window.__game; g.tick(1/60, 150); g.draw(); return g.rp(); }); console.log(JSON.stringify(r)); await shot('2');
  r = await p.evaluate(() => { const g = window.__game; let n = 0; while (g.rp() && n++ < 3000) g.tick(1/60, 1); g.tick(1/60, 5); g.draw(); return { n, hidden: document.getElementById('panel').hidden, rb: document.getElementById('replay').hidden, title: document.getElementById('title').textContent }; }); console.log(JSON.stringify(r)); await shot('3');
  await b.close();
})();
