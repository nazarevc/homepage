const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&ev=race&mt=2', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  await p.screenshot({ path: 'canyon0.jpg', type: 'jpeg', quality: 75 });
  const r = await p.evaluate(() => { const g = window.__game, C = g.course; g.start(); g.weather(0); const log = []; let last = '';
    g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 18) - i.x) * 0.2 - i.hd * 1.5)) }; });
    const shots = {}; for (let n = 0; n < 60 * 200 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); const i = g.info(); const t = document.getElementById('toast').textContent; if (t !== last) { last = t; if (/Wipe|crash|push/.test(t)) log.push([Math.round(i.s), t.slice(0, 24)]); }
      for (const q of [300, 1000, 1700]) if (!shots[q] && i.s > q) { g.draw(); shots[q] = document.querySelector('canvas').toDataURL('image/jpeg', 0.75); } }
    window.__shots = shots; return [g.state(), +g.info().time.toFixed(1), g.info().wipes, log, g.riv()]; });
  console.log(JSON.stringify(r)); const sh = await p.evaluate(() => window.__shots); for (const k in sh) require('fs').writeFileSync('canyon' + k + '.jpg', Buffer.from(sh[k].split(',')[1], 'base64'));
  await b.close();
})();
