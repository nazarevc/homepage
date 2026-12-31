const puppeteer = require('puppeteer-core');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (q, tag) => { const c = await b.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', tag, e.message)); await p.goto('https://nazare.io/powder/?manual&' + q, { waitUntil: 'load' }); await W(3000); return p; };
  for (const q of ['ev=race&mt=3', 'ev=air&mt=3', 'ev=gifts&mt=0', 'ev=race&mt=1']) { const p = await mk(q, q);
    console.log(q, JSON.stringify(await p.evaluate(() => { const g = window.__game, C = g.course; g.start(); g.weather(0); g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 18) - i.x) * 0.2 - i.hd * 1.5)) }; }); let n = 0; while (g.state() === 'play' && n++ < 2500) { g.tick(1 / 60, 1); if (g.ev().phase === 'wait' && n % 30 === 0) g.tap(); } return [document.getElementById('ver').textContent, Math.round(g.info().s), g.info().wipes]; }))); await p.close(); }
  const code = 'zc' + Math.floor(Math.random() * 90000 + 10000);
  const A = await mk('ev=race&mt=3&room=' + code, 'A'); const B = await mk('ev=race&mt=0&ski=1&room=' + code, 'B'); await W(6000);
  for (const [t, p] of [['A', A], ['B', B]]) console.log(t, p.url(), JSON.stringify(await p.evaluate(() => [document.querySelector('#mts .on').textContent, document.getElementById('room').innerText.replace(/\n/g, ' | ').slice(0, 120), document.getElementById('go').textContent])));
  await b.close();
})();
