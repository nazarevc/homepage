const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const jobs = process.argv.slice(2); let k = 0;
  for (const j of jobs) { const [q, s, off] = j.split('@');
    const p = await b.newPage(); await p.setViewport({ width: 800, height: 500 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
    for (const ss of s.split('/')) { const d = await p.evaluate((s, off) => { const g = window.__game; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,#feed,.top,#stick,#btns,#map').forEach(e => e.style.display = 'none'); g.goto(s, 16); g.bot(() => ({ sx: off })); for (let k = 0; k < 70; k++) g.tick(1 / 60, 1); g.draw(); return document.querySelector('canvas').toDataURL('image/jpeg', 0.85); }, +ss, +(off || 0));
      fs.writeFileSync(`/tmp/pt/shot_${k++}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
    await p.close(); }
  await b.close();
})();
