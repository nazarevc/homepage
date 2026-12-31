const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const mt of [0, 1]) {
    const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, hasTouch: true, isMobile: true }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&ev=gifts&mt=' + mt, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
    const r = await p.evaluate((mt) => { const g = window.__game, C = g.course, MF = mt ? -1 : 1, out = []; g.view(1);
      // full plain run on the center line
      g.start(); g.weather(0); g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; }); let n = 0; while (g.state() === 'play' && n++ < 12000) g.tick(1/60, 1); out.push(['plain', +g.info().time.toFixed(1), g.info().wipes]);
      // express rail: line up at the edge before the small ramp
      g.start(); g.weather(0); g.goto(560, 24); let last = '', log = [], shot = '';
      g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 12) + 20 * MF - i.x) * 0.3 - i.hd * 1.5)) }; });
      for (n = 0; n < 900; n++) { g.tick(1/60, 1); const i = g.info(), t = document.getElementById('toast').textContent; if (t !== last) { last = t; log.push([Math.round(i.s), t.slice(0, 40)]); } if (i.rail && i.s > 690 && !shot) { g.draw(); shot = document.getElementById('c').toDataURL('image/jpeg', 0.75); } if (i.s > 800) break; }
      out.push(['express', log, +g.info().sp.toFixed(1), g.info().wipes]);
      // needle
      g.start(); g.weather(0); g.goto(250, 20); last = ''; log = [];
      g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 12) + 12 * MF - i.x) * 0.3 - i.hd * 1.5)) }; });
      for (n = 0; n < 400; n++) { g.tick(1/60, 1); const i = g.info(), t = document.getElementById('toast').textContent; if (t !== last) { last = t; log.push([Math.round(i.s), t.slice(0, 40)]); } if (i.s > 330) break; }
      out.push(['needle', log, g.info().wipes]); return [out, shot]; }, mt);
    require('fs').writeFileSync('/tmp/pt/lines' + mt + '.jpg', Buffer.from((r[1].split(',')[1] || ''), 'base64')); console.log(mt, JSON.stringify(r[0])); await p.close();
  }
  await b.close();
})();
