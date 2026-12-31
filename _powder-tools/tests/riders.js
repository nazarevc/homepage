const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 700, height: 700, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  await p.evaluate(() => { const g = window.__game; document.getElementById('panel').hidden = true; g.start(); g.bot(() => ({})); g.goto(2440, 20); g.tick(1/60, 120); });
  for (let i = 0; i < 4; i++) {
    await p.evaluate((i) => { const g = window.__game; g.rider(i); g.tick(1/60, 2); g.close(3.0, 1.5, -1.2, 32); }, i);
    await p.screenshot({ path: `/tmp/pt/r${i}-front.jpg`, quality: 85, type: 'jpeg' });
    await p.evaluate(() => { const g = window.__game; const c = [0.5, 1.9, 3.8]; for (let k=0;k<35;k++){ g.close(c[0],c[1],c[2],32); g.glance(); g.tick(1/60,1);} g.close(c[0],c[1],c[2],32); });
    await p.screenshot({ path: `/tmp/pt/r${i}-back.jpg`, quality: 85, type: 'jpeg' });
  }
  // tilt: phone near upright, steady, then leaned 15 degrees right
  const r = await p.evaluate(() => { const g = window.__game, t = g.tilt; t.on = true; const ev = (bt, gm) => window.dispatchEvent(Object.assign(new Event('deviceorientation'), { beta: bt, gamma: gm, alpha: 0 })); const out = [];
    for (let i = 0; i < 30; i++) ev(75, 4); out.push(['steady', t.sx, t.zero]); for (let i = 0; i < 5; i++) ev(75, 50); out.push(['lean', t.sx]); for (let i = 0; i < 5; i++) ev(80, 4 / Math.cos(80*Math.PI/180) * Math.cos(75*Math.PI/180)); out.push(['more upright same lean', t.sx]); for (let i = 0; i < 5; i++) ev(40, -25); out.push(['left', t.sx]); return out; });
  console.log(JSON.stringify(r));
  await b.close();
})();
