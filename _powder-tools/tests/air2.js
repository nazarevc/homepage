const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=0', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game; g.mode('air'); g.view(1); g.start(); g.bot(() => { const i = g.info(); return { grab: !i.grounded && i.h > 2 && i.airT < 2 }; }); let n = 0, shot = 0, at = [], ph = {};
    while (g.state() === 'play' && n++ < 12000) { g.tick(1/60, 1); const E = g.ev(); if (E.phase) { ph[E.phase] = (ph[E.phase] || 0) + 1; if (E.phase === 'wait' && ph.wait % 30 === 0) g.tap(); continue; } const i = g.info(); if (!i.grounded && i.airT > 1.2 && !shot) { shot = 1; g.draw(); window.__d = document.getElementById('c').toDataURL('image/jpeg', 0.7); } if (!i.grounded) at[g.ev().i] = Math.max(at[g.ev().i] || 0, i.airT); }
    return [g.ev().res, ph, at, g.info().wipes, g.info().score, document.getElementById('sheet').innerText, window.__d]; });
  require('fs').writeFileSync('/tmp/pt/air.jpg', Buffer.from(r.pop().split(',')[1], 'base64')); console.log(JSON.stringify(r));
  const r2 = await p.evaluate(() => { const g = window.__game; g.mode('race'); g.start(); g.bot(() => ({})); g.tick(1/60, 600); g.close(4, 1.6, -5, 40); g.draw(); window.__d2 = document.getElementById('c').toDataURL('image/jpeg', 0.8); g.goto(g.course.FINISH - 60, 20); let n = 0; while (document.getElementById('panel').hidden && n++ < 12000) g.tick(1/60, 1); return [g.info().score, window.__d2]; }); require('fs').writeFileSync('/tmp/pt/arms.jpg', Buffer.from(r2.pop().split(',')[1], 'base64'));
  console.log(JSON.stringify(r2)); await b.close();
})();
