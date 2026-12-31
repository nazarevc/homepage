const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  for (const m of ['gifts', 'race']) {
    const r = await p.evaluate((m) => { const g = window.__game; g.mode(m); g.start(); g.bot(() => ({})); g.tick(1/60, 200); const pl = document.getElementById('place').textContent, rv = g.rivXY().length; g.goto(g.course.FINISH - 60, 20); let n = 0; while (document.getElementById('panel').hidden && n++ < 6000) g.tick(1/60, 1);
      return [m, pl, document.getElementById('blurb').textContent.slice(0, 30), document.getElementById('title').textContent, [...document.querySelectorAll('#sheet div')].map(d => d.textContent).join(' | ')]; }, m);
    console.log(JSON.stringify(r));
  }
  await b.close();
})();
