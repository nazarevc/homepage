const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&ev=gifts&mt=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const r = await p.evaluate(() => { const g = window.__game, feeds = []; g.start(); g.weather(0); g.goto(330, 24); let lastF = '';
    g.bot(() => { const i = g.info(); const o = {}; if (i.grounded && i.s > 380 && i.s < 393.5) { o.jump = true; o.sx = 0; } if (!i.grounded && i.airT > 0.1 && i.airT < 1.55) { o.sx = 1; o.grab = i.airT > 0.3 && i.airT < 1.3; } return o; });
    for (let n = 0; n < 500; n++) { g.tick(1 / 60, 1); const i = g.info(); const f = document.getElementById('feed').textContent; if (f !== lastF) { lastF = f; feeds.push([+i.airT.toFixed(2), f]); }
      if (!window.__shot && !i.grounded && i.airT > 1.3) { g.draw(); window.__shot = document.querySelector('canvas').toDataURL('image/jpeg', 0.8); } if (i.grounded && i.s > 420) { for (let k = 0; k < 200; k++) g.tick(1 / 60, 1); break; } }
    return [feeds, document.getElementById('toast').textContent, g.info().score, g.info().wipes]; });
  console.log(JSON.stringify(r)); const d = await p.evaluate(() => window.__shot || ''); if (d) require('fs').writeFileSync('air56.jpg', Buffer.from(d.split(',')[1], 'base64')); await b.close();
})();
