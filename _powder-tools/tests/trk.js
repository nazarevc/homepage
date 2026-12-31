const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let row = 0;
  for (const ski of [0, 1]) {
    const p = await b.newPage(); await p.setViewport({ width: 600, height: 520 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument(() => { try { localStorage.setItem('nz-powder-rider', '1'); localStorage.setItem('nz-powder-view', '2'); } catch (e) {} });
    await p.goto('http://localhost:8765/powder/?manual&ev=air&mt=1&ski=' + ski, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4500));
    let col = 0;
    for (const gd of ['', 'l', 'r', 'u', 'd']) {
      const d = await p.evaluate((gd) => { const g = window.__game; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,.top,#stick,#btns,#map').forEach(e => e.style.display = 'none'); g.goto(80, 20); g.bot(() => ({ jump: true })); g.tick(1 / 60, 30); g.bot(() => ({})); g.tick(1 / 60, 6);
        g.bot(() => ({ grab: true, gdir: gd, boost: true })); g.tick(1 / 60, 24); const gg = g.grabGap(); g.close(3.4, 0.9, -2.6, 42); const im = document.querySelector('canvas').toDataURL('image/jpeg', 0.92); g.bot(() => ({})); g.tick(1 / 60, 2); const ch = (document.querySelector('#chain') || {}).textContent; g.tick(1 / 60, 150); return [im, gg[0].toFixed(3), document.querySelector('#feed').textContent, document.querySelector('#wheel').innerText, (document.querySelector('#chain') || {}).textContent]; }, gd);
      console.log(ski ? 'ski' : 'board', JSON.stringify(gd), 'gap', d[1], '|', d[2], '|', d[4], col ? '' : '| ' + d[3].replace(/\n/g, ' / ')); fs.writeFileSync(`/tmp/pt/trk_${ski}_${col++}.jpg`, Buffer.from(d[0].split(',')[1], 'base64')); }
    await p.close(); }
  await b.close();
})();
