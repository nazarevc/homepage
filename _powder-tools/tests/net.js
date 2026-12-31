const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (tag, q) => { const c = await b.createIncognitoBrowserContext ? await b.createIncognitoBrowserContext() : await b.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: 390, height: 780, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
    p.on('pageerror', e => console.log(tag, 'PAGEERR', e.message)); await p.goto('http://localhost:8765/powder/?manual&mt=0&roomhost=localhost:8787' + q, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500)); return p; };
  const A = await mk('A', ''), B = await mk('B', '');
  await A.evaluate(() => window.__game.join('test1')); await new Promise(r => setTimeout(r, 600)); await B.evaluate(() => window.__game.join('test1')); await new Promise(r => setTimeout(r, 800));
  console.log('A', JSON.stringify(await A.evaluate(() => [window.__game.net(), document.getElementById('room').innerText, document.getElementById('go').textContent])));
  console.log('B', JSON.stringify(await B.evaluate(() => [window.__game.net(), document.getElementById('go').textContent])));
  // both run in real time: the bot follows the center line; B rides 1.2 m beside A's line
  const run = (off, push) => { const g = window.__game, C = g.course; window.__log = []; let last = '';
    g.bot(() => { const i = g.info(); const o = { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) + off - i.x) * 0.15 - i.hd * 1.5)) }; if (push) { const R = g.rivXY()[0]; o.grab = Math.abs(R[1] - i.s) < 2.4 && Math.abs(R[0] - i.x) < 2.5 && (Date.now() % 300 < 150); } return o; });
    window.__iv = setInterval(() => { g.tick(1/30, 1); const t = document.getElementById('toast').textContent; if (t !== last) { last = t; window.__log.push([Math.round(g.info().s), t]); } }, 33); };
  await A.evaluate(run, 0, false); await B.evaluate(run, 1.6, true);
  await A.evaluate(() => window.__game.go());
  await new Promise(r => setTimeout(r, 3000));
  console.log('hold A', JSON.stringify(await A.evaluate(() => [window.__game.state(), window.__game.net().hold, window.__game.info().s])));
  await new Promise(r => setTimeout(r, 9000));
  await A.evaluate(() => window.__game.draw()); await A.screenshot({ path: '/tmp/pt/netA.jpg', quality: 75, type: 'jpeg' }); await B.evaluate(() => window.__game.draw()); await B.screenshot({ path: '/tmp/pt/netB.jpg', quality: 75, type: 'jpeg' });
  for (const [t, p] of [['A', A], ['B', B]]) console.log(t, JSON.stringify(await p.evaluate(() => [window.__game.info().s, window.__game.rivXY(), window.__game.info().wipes, document.getElementById('place').textContent, window.__log])));
  // jump both near the finish to check results
  await A.evaluate(() => window.__game.goto(window.__game.course.FINISH - 60, 20)); await new Promise(r => setTimeout(r, 3000)); await B.evaluate(() => window.__game.goto(window.__game.course.FINISH - 60, 20));
  await new Promise(r => setTimeout(r, 14000));
  for (const [t, p] of [['A', A], ['B', B]]) console.log(t, JSON.stringify(await p.evaluate(() => [window.__game.state(), window.__game.net(), document.getElementById('room').innerText, document.getElementById('go').textContent, document.getElementById('sheet').innerText.slice(0, 80), window.__log.slice(-3)])));
  await b.close();
})();
