const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&ev=race&mt=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2000));
  await p.evaluate(() => document.querySelectorAll('#daily button')[1].click()); await new Promise(r => setTimeout(r, 3500)); console.log(p.url());
  if (!p.url().includes('manual')) { await p.goto(p.url() + '&manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500)); }
  console.log(JSON.stringify(await p.evaluate(() => [document.getElementById('blurb').textContent, document.getElementById('daily').innerText, document.getElementById('go').textContent])));
  const r = await p.evaluate(() => { const g = window.__game, C = g.course, log = []; let last = '', n = 0, shot = 0;
    document.getElementById('go').click();
    g.bot(() => { const i = g.info(), L = +(/Lesson (\d)/.exec(document.getElementById('lesson').textContent) || [0, 0])[1], air = !i.grounded && !i.rail, t = n % 600; const o = { sx: 0, sy: 0 };
      if (i.grounded) o.sx = Math.max(-1, Math.min(1, (C.cx(i.s + 12) + (L === 7 ? -14 : 0) - i.x) * 0.3 - i.hd * 1.5));
      if (L === 1) o.jump = n % 80 < 40;
      if (air && L === 2) o.sx = i.airT < 0.75 ? 1 : 0; if (air && L === 3) o.sy = i.airT < 0.8 ? 1 : 0; if (air && L === 4) o.grab = i.airT > 0.2 && i.airT < 1.0;
      if (air && L === 5) o.grab = (i.airT > 0.2 && i.airT < 0.28) || (i.airT > 0.36 && i.airT < 1.1);
      if (air && L === 6) { o.sx = i.airT < 0.75 ? 1 : 0; o.grab = i.airT > 0.2 && i.airT < 1.0; }
      if (L === 7 && i.rail) o.jump = false; return o; });
    for (; n < 60 * 150 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); const t = document.getElementById('toast').textContent + ' | ' + document.getElementById('lesson').textContent.slice(0, 22); if (t !== last) { last = t; log.push([n, Math.round(g.info().s), t]); }
      if (n === 200) { g.draw(); window.__shot = 1; } }
    return [log, g.state(), g.info().airT]; });
  console.log(JSON.stringify(r)); await b.close();
})();
