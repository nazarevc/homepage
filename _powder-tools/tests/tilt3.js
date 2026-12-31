const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2000));
  const r = await p.evaluate(() => { const g = window.__game, t = g.tilt; g.start(); t.on = true; const R = Math.PI/180; const ev = (bt, gm) => window.dispatchEvent(Object.assign(new Event('deviceorientation'), { beta: bt, gamma: gm, alpha: 0 })); const out = [];
    for (let i = 0; i < 30; i++) ev(60, 1); out.push(['level', t.sx]); for (let i = 0; i < 5; i++) ev(60, 13); out.push(['6 deg lean, start', +t.sx.toFixed(2)]); for (let i = 0; i < 600; i++) ev(60, 13); out.push(['same lean after 10 s', +t.sx.toFixed(2)]); for (let i = 0; i < 5; i++) ev(60, 1); out.push(['level again', +t.sx.toFixed(2)]); for (let i = 0; i < 5; i++) ev(60, -40); out.push(['hard left', +t.sx.toFixed(2)]); return out; });
  console.log(JSON.stringify(r)); await b.close();
})();
