const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  await p.screenshot({ path: '/tmp/pt/panel-phone.jpg', quality: 80, type: 'jpeg' });
  const r = await p.evaluate(() => { const g = window.__game, t = g.tilt; g.rider(3); g.start(); t.on = true; const R = Math.PI/180; const ev = (bt, gm) => window.dispatchEvent(Object.assign(new Event('deviceorientation'), { beta: bt, gamma: gm, alpha: 0 })); const out = [];
    const gm = (bt, roll) => Math.asin(Math.sin(roll*R)/Math.cos(bt*R))/R;   // gamma that gives a true lean of "roll" at pitch bt
    for (let i = 0; i < 30; i++) ev(75, gm(75, 2)); out.push(['steady', t.sx, t.zero]); for (let i = 0; i < 5; i++) ev(75, gm(75, 14)); out.push(['lean 12 right', t.sx]); for (let i = 0; i < 5; i++) ev(82, gm(82, 2)); out.push(['more upright, no lean', t.sx, gm(82,2)]); for (let i = 0; i < 5; i++) ev(40, gm(40, -10)); out.push(['12 left', t.sx]);
    g.bot(() => ({})); g.tick(1/60, 600); out.push(g.info().s, g.state()); return out; });
  console.log(JSON.stringify(r));
  await b.close();
})();
