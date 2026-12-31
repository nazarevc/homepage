const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const ski of [0, 1]) {
    const p = await b.newPage(); await p.setViewport({ width: 700, height: 520 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument(() => { try { localStorage.setItem('nz-powder-rider', '1'); localStorage.setItem('nz-powder-view', '2'); } catch (e) {} });
    await p.goto('http://localhost:8765/powder/?manual&mt=1&ev=air&ski=' + ski, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4500));
    const d = await p.evaluate(() => { const g = window.__game; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,.top,#stick,#btns,#map').forEach(e => e.style.display = 'none'); const out = [], log = [];
      const shot = (dx) => { g.close(3.2, 1.2, dx, 42); out.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.9)); };
      g.goto(80, 20); g.bot(() => ({})); g.tick(1 / 60, 100); shot(-2.4);
      for (let r = 0; r < 2; r++) { g.bot(() => ({ jump: true })); g.tick(1 / 60, 30); g.bot(() => ({})); g.tick(1 / 60, 2); let n = 0; while (!g.info().grounded && n++ < 400) { const i = g.info(); g.bot(() => ({ sx: Math.abs(i.yaw) < 165 ? 1 : 0 })); g.tick(1 / 60, 1); } log.push('sw ' + g.dance()[3] + ' feed ' + document.querySelector('#feed').textContent); g.bot(() => ({})); g.tick(1 / 60, 100); shot(-2.4); g.bot(() => ({ sx: 0.7 })); g.tick(1 / 60, 30); shot(-2.4); g.bot(() => ({})); g.tick(1 / 60, 40); }
      return [out, log]; });
    console.log(ski ? 'ski' : 'board', d[1]); d[0].forEach((u, i) => fs.writeFileSync(`/tmp/pt/sw_${ski}_${i}.jpg`, Buffer.from(u.split(',')[1], 'base64'))); await p.close(); }
  await b.close();
})();
