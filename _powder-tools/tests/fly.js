const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const q = process.argv[2], from = +process.argv[3] || 30, step = +process.argv[4] || 150, n = +process.argv[5] || 20, tag = process.argv[6] || 'fly';
  const p = await b.newPage(); await p.setViewport({ width: 600, height: 380 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  await p.evaluate(() => { const g = window.__game; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,#feed,.top,#stick,#btns,#map').forEach(e => e.style.display = 'none'); });
  for (let i = 0; i < n; i++) { const s = from + i * step;
    const d = await p.evaluate((s) => { const g = window.__game; g.goto(s, 16); g.bot(() => ({})); for (let k = 0; k < 50; k++) g.tick(1 / 60, 1); g.draw(); return document.querySelector('canvas').toDataURL('image/jpeg', 0.8); }, s);
    fs.writeFileSync(`/tmp/pt/${tag}_${String(i).padStart(2, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  await b.close();
})();
