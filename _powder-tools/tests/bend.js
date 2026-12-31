const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const q of process.argv[2].split(',')) {
    const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2000));
    const r = await p.evaluate((naive) => { const g = window.__game, C = g.course; g.start(); g.weather(0); const W = []; let lw = 0, maxSp = 0, maxOff = 0, offAt = 0;
      g.bot(() => { const i = g.info(); const bend = Math.atan((C.cx(i.s + 14) - C.cx(i.s + 2)) / 12); return { sx: i.grounded ? Math.max(-1, Math.min(1, (C.cx(i.s + 16) - i.x) * 0.16 - (i.hd - (naive ? 0 : bend)) * 1.6)) : 0 }; });
      for (let n = 0; n < 60 * 240; n++) { g.tick(1 / 60, 1); const i = g.info(); maxSp = Math.max(maxSp, i.sp); const e = C.edge(i.x, i.s); if (i.grounded && e > maxOff) { maxOff = e; offAt = Math.round(i.s); } if (i.wipes > lw) { lw = i.wipes; W.push(Math.round(i.s)); } if (g.state() !== 'play') break; }
      return [g.state(), +g.info().time.toFixed(1), Math.round(maxSp * 3.6), 'wipes at', W, 'max off piste', +maxOff.toFixed(1), offAt]; }, process.argv[3] === 'naive');
    console.log(q, JSON.stringify(r)); await p.close(); }
  await b.close();
})();
