const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let k = 0;
  for (const [rider, q] of [[1, 'ski=1'], [1, 'ski=1&curl=-1'], [0, 'ski=1'], [1, 'ski=0']]) {
    const p = await b.newPage(); await p.setViewport({ width: 700, height: 500 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument((r) => { try { localStorage.setItem('nz-powder-rider', String(r)); } catch (e) {} }, rider);
    await p.goto('http://localhost:8765/powder/?manual&ev=air&mt=1&' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4000));
    for (const [sx, cam] of [[0, [1.6, 1.2, -2.2, 36]], [0.9, [0.3, 1.3, 3.0, 40]], [0, [-2.4, 1.0, 0.3, 36]]]) {
      const d = await p.evaluate((sx, cam) => { const g = window.__game; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,#feed,.top,#stick,#btns,#map').forEach(e => e.style.display = 'none'); g.goto(80, 22); g.bot(() => ({})); for (let k = 0; k < 20; k++) g.tick(1 / 60, 1); g.bot(() => ({ sx })); for (let k = 0; k < 28; k++) g.tick(1 / 60, 1);
        g.close(cam[0], cam[1], cam[2], cam[3]); return document.querySelector('canvas').toDataURL('image/jpeg', 0.92); }, sx, cam);
      fs.writeFileSync(`/tmp/pt/hand_${k++}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
    await p.close(); }
  await b.close();
})();
