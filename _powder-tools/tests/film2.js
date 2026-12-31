const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=0', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  let r = await p.evaluate(() => { const g = window.__game; g.mode('gifts'); g.view(1); g.start(); g.weather(0);
    g.goto(340, 26); g.bot(() => { const i = g.info(); return { jump: i.s > 382 && i.s < 395, grab: !i.grounded && i.h > 1.5 && i.airT < 1.4 }; }); g.tick(1/60, 420);
    g.bot(() => ({})); g.goto(g.course.FINISH - 40, 20); let n = 0; while (document.getElementById('panel').hidden && n++ < 6000) g.tick(1/60, 1);
    const c = document.getElementById('clip'); const lab0 = c.textContent, hid = c.hidden; c.click();
    window.__iv = setInterval(() => { g.tick(1/30, 1); g.draw(); }, 33); return [g.clips(), hid, lab0, c.textContent]; });
  console.log(JSON.stringify(r));
  await new Promise(r => setTimeout(r, 2500));
  const f = await p.evaluate(() => window.__game.film()); require('fs').writeFileSync('/tmp/pt/film.jpg', Buffer.from(f[0].split(',')[1] || '', 'base64'));
  for (let k = 0; k < 30; k++) { await new Promise(r => setTimeout(r, 1000)); const z = await p.evaluate(() => [!!window.__game.rp(), document.getElementById('clip').textContent, window.__game.film().slice(1)]); if (!z[0] && z[2][0]) { console.log(k, JSON.stringify(z)); break; } if (k === 29) console.log('timeout', JSON.stringify(z)); }
  const d = await p.evaluate(() => new Promise(r => { const f = window.__game.filmFile(); if (!f) return r(''); const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); })); if (d) require('fs').writeFileSync('/tmp/pt/clip.' + (d.indexOf('mp4') > 0 ? 'mp4' : 'webm'), Buffer.from(d.split(',')[1], 'base64'));
  await b.close();
})();
