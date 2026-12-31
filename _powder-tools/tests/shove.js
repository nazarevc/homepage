const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  let r = await p.evaluate(() => { const g = window.__game, C = g.course; g.mode('race'); g.view(1); g.start(); g.weather(0); const msgs = {}; let last = '';
    g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; });
    let n = 0; while (g.state() === 'play' && n++ < 9000) { g.tick(1/60, 1); const t = document.getElementById('toast').textContent; if (t !== last) { last = t; if (/push|crash/.test(t)) msgs[t] = (msgs[t] || 0) + 1; } }
    const i = g.info(); let m = 0; while (g.riv().some(x => !x[3]) && m++ < 4000) g.tick(1/60, 1); return [i.time, i.wipes, g.riv(), msgs]; });
  console.log(JSON.stringify(r));
  // the bot chases Krampus and presses Push when close
  r = await p.evaluate(() => { const g = window.__game; g.start(); g.weather(0); let last = '', out = [], k = 0, shot = false;
    g.bot(() => { const i = g.info(), K = g.rivXY()[0]; const near = Math.abs(K[1] - i.s) < 2.4 && Math.abs(K[0] - i.x) < 2.5; k++; return { sx: Math.max(-1, Math.min(1, (K[0] - 1.6 - i.x) * 0.4 - i.hd * 1.5)), sy: K[1] > i.s + 2 ? -1 : 0, boost: K[1] > i.s + 2, grab: near && k % 6 < 3 }; });
    for (let n = 0; n < 2400; n++) { g.tick(1/60, 1); const t = document.getElementById('toast').textContent; if (t !== last) { last = t; out.push([n, t]); if (/You push/.test(t)) { g.tick(1/60, 8); g.draw(); shot = true; break; } } } return [shot, out.slice(-4), g.info().wipes, g.info().score]; });
  console.log(JSON.stringify(r)); await p.screenshot({ path: '/tmp/pt/shove.jpg', quality: 80, type: 'jpeg' });
  await b.close();
})();
