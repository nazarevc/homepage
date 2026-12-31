const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, hasTouch: true, isMobile: true }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=0&ev=race', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  for (let race = 0; race < 2; race++) {
    const r = await p.evaluate(async (race) => { const g = window.__game, C = g.course; g.start(); g.weather(0); let last = '', out = [], k = 0;
      g.bot(() => { const i = g.info(), K = g.rivXY()[0]; const near = Math.abs(K[1] - i.s) < 2.4 && Math.abs(K[0] - i.x) < 2.5; k++; return race ? { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) } : { sx: Math.max(-1, Math.min(1, (K[0] + 1.7 - i.x) * 0.5 - i.hd * 1.5)), grab: near && k % 6 < 3 }; });
      for (let n = 0; n < (race ? 5400 : 900); n++) { g.tick(1/60, 1); if (n % 30 === 0) await new Promise(r => setTimeout(r, 0)); const t = document.getElementById('toast').textContent; if (t !== last) { last = t; if (/Krampus|forgot|even/.test(t)) out.push([n, t]); } if (g.state() !== 'play') break; }
      return [out, localStorage.getItem('nz-powder-grudge'), g.info().wipes, document.getElementById('lights').children.length]; }, race);
    console.log(JSON.stringify(r)); await p.evaluate(() => { const g = window.__game; g.goto(g.course.FINISH - 30, 20); g.bot(() => ({})); let n = 0; while (document.getElementById('panel').hidden && n++ < 3000) g.tick(1/60, 1); return 1; }); console.log(await p.evaluate(() => localStorage.getItem('nz-powder-grudge')));
  }
  await b.close();
})();
