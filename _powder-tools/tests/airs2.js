const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let r = 0;
  for (const [ski, sx, sy] of [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 0, 0]]) {
    const p = await b.newPage(); await p.setViewport({ width: 420, height: 420 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument(() => { try { localStorage.setItem('nz-powder-rider', '1'); localStorage.setItem('nz-powder-view', '2'); } catch (e) {} });
    await p.goto('http://localhost:8765/powder/?manual&ev=air&mt=1&ski=' + ski, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4500));
    const out = await p.evaluate((sx, sy) => { const g = window.__game, o = []; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,#feed,.top,#stick,#btns,#map,#wheel').forEach(e => e.style.display = 'none');
      const gp = g.course.gaps ? null : null; g.bot(() => ({})); let n = 0; while (g.info().grounded && n++ < 2000) g.tick(1 / 60, 1);
      for (let i = 0; i < 8; i++) { g.bot(() => ({ sx: i > 0 && i < 6 ? sx : 0, sy: i > 0 && i < 6 ? sy : 0 })); g.tick(1 / 60, i ? 14 : 4); g.close(3.4, 0.9, -2.6, 42); o.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.9)); } return o; }, sx, sy);
    out.forEach((u, i) => fs.writeFileSync(`/tmp/pt/a2_${r}_${i}.jpg`, Buffer.from(u.split(',')[1], 'base64'))); r++; await p.close(); }
  await b.close();
})();
