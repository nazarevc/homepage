const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let k = 0;
  for (const rider of [0, 1]) {
    const p = await b.newPage(); await p.setViewport({ width: 700, height: 500 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument((r) => { try { localStorage.setItem('nz-powder-rider', String(r)); localStorage.setItem('nz-powder-zoom', '0'); } catch (e) {} }, rider);
    await p.goto('http://localhost:8765/powder/?manual&ev=air&mt=1&ski=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4000));
    if (!rider) await p.evaluate(() => { const v = document.getElementById('view'); if (v) v.click(); });
    for (const [sx, n] of [[0, 30], [1, 26], [-1, 26], [0.5, 30], [-0.5, 30]]) {
      const d = await p.evaluate((sx, n) => { const g = window.__game; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,#feed,.top,#stick,#btns,#map').forEach(e => e.style.display = 'none'); g.goto(80, 22); g.bot(() => ({})); for (let k = 0; k < 20; k++) g.tick(1 / 60, 1); g.bot(() => ({ sx })); for (let k = 0; k < n; k++) g.tick(1 / 60, 1);
        g.draw(); return [document.querySelector('canvas').toDataURL('image/jpeg', 0.92), document.getElementById('view').textContent]; }, sx, n);
      if (!k) console.log(d[1]); fs.writeFileSync(`/tmp/pt/lean_${k++}.jpg`, Buffer.from(d[0].split(',')[1], 'base64')); }
    await p.close(); }
  await b.close();
})();
