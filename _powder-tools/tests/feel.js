const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const q of (process.argv[2] || 'ev=gifts&mt=0,ev=race&mt=1,ev=race&mt=2,ev=air&mt=0').split(',')) {
    const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', q, e.message));
    await p.goto('http://localhost:8765/powder/?manual&' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
    const r = await p.evaluate((smart) => { const g = window.__game, C = g.course; g.start(); g.weather(0); const log = {}; let last = '', lastF = '', n = 0, maxSp = 0, shot = 0;
      g.bot(() => { const i = g.info(); const o = { sx: i.grounded ? Math.max(-1, Math.min(1, (C.cx(i.s + 18) - i.x) * 0.2 - i.hd * 1.5)) : 0 };
        if (smart) { o.boost = i.grounded && n % 400 < 150; if (!i.grounded && !i.rail) { o.sx = i.airT > 0.15 && i.airT < 0.15 + 0.72 * Math.floor((i.airT + 0.6) / 0.9) ? 0 : 0; if (i.h > 2 && i.airT < 0.85) o.sx = 1; o.grab = i.h > 1.5 && i.airT > 0.2 && i.airT < 0.9; } }
        return o; });
      for (; n < 60 * 220 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); if (g.ev().phase === 'wait' && n % 30 === 0) g.tap(); const i = g.info(); maxSp = Math.max(maxSp, i.sp);
        const t = document.getElementById('toast').textContent.slice(0, 14), f = document.getElementById('feed').textContent; if (t !== last) { last = t; if (/Wipe|Huge|Massive|Unreal/.test(t)) log[t] = (log[t] || 0) + 1; } if (f !== lastF) { lastF = f; if (f) log[f] = (log[f] || 0) + 1; }
        if (!shot && i.sp > 33 && i.grounded && n > 600) { shot = 1; g.draw(); window.__shot = document.querySelector('canvas').toDataURL('image/jpeg', 0.8); } }
      return [g.state(), +i0(g), g.info().wipes, Math.round(maxSp * 3.6), log, g.info().score]; function i0(g) { return g.info().time.toFixed(1); } }, q.indexOf('gifts') > 0);
    console.log(q, JSON.stringify(r)); const d = await p.evaluate(() => window.__shot || ''); if (d) require('fs').writeFileSync('feel_' + q.replace(/\W/g, '') + '.jpg', Buffer.from(d.split(',')[1], 'base64')); await p.close(); }
  await b.close();
})();
