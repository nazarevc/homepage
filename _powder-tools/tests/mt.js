const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const mt of [1, 0]) {
    const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&mt=' + mt, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
    if (mt) { await p.evaluate(() => window.__game.draw()); await p.screenshot({ path: '/tmp/pt/mt_panel.jpg', quality: 75, type: 'jpeg' }); }
    const r = await p.evaluate((mt) => { const g = window.__game, C = g.course; g.mode('race'); g.view(1); g.start(); g.weather(0);
      g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; });
      let n = 0, vmax = 0; const shots = []; while (g.state() === 'play' && n++ < 9000) { g.tick(1/60, 1); const i = g.info(); vmax = Math.max(vmax, i.sp); if (mt && (n === 500 || n === 2600)) { g.draw(); shots.push(document.getElementById('c').toDataURL('image/jpeg', 0.75)); } }
      const i = g.info(); let m = 0; while (g.riv().some(x => !x[3]) && m++ < 5000) g.tick(1/60, 1); return [window.__T0, i.time, i.wipes, vmax * 3.6, g.riv().map(x => x[3]), shots]; }, mt);
    const shots = r.pop(); console.log(mt, JSON.stringify(r)); shots.forEach((d, k) => require('fs').writeFileSync('/tmp/pt/mt' + k + '.jpg', Buffer.from(d.split(',')[1], 'base64')));
    await p.close();
  }
  await b.close();
})();
