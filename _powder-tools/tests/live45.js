const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const q of ['ev=race&mt=3', 'ev=gifts&mt=2', 'ev=race&mt=1', 'ev=gifts&mt=0']) { const p = await b.newPage(); let errs = 0; p.on('pageerror', e => { errs++; console.log('PAGEERR', e.message); });
    await p.goto('https://nazare.io/powder/?manual=1&' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
    const r = await p.evaluate(() => { const g = window.__game, C = g.course; g.start(); g.weather(0); g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; }); let n = 0; while (g.state() === 'play' && n++ < 4000) { g.tick(1/60, 1); if (g.ev().phase === 'wait' && n % 30 === 0) g.tap(); } return [document.getElementById('ver').textContent, Math.round(g.info().s), g.info().wipes]; });
    console.log(q, JSON.stringify(r), 'errors', errs); await p.close(); }
  await b.close();
})();
