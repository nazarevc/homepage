const puppeteer = require('puppeteer-core');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mk = async (tag, ev) => { const c = await b.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log(tag, 'PAGEERR', e.message));
    await p.goto('http://localhost:8765/powder/?manual&mt=0&ev=' + ev + '&roomhost=localhost:8787', { waitUntil: 'load' }); await W(2500); return p; };
  const look = async (p, tag) => console.log(tag, JSON.stringify(await p.evaluate(() => [location.search, document.getElementById('go').textContent, document.getElementById('toast').textContent, document.getElementById('feed').textContent, document.getElementById('room').innerText.replace(/\n/g, ' | '), window.__game.state()])));
  const drive = p => p.evaluate(() => { const g = window.__game, C = g.course; g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) + (g.net().you - 0.5) * 3 - i.x) * 0.15 - i.hd * 1.5)), jump: Math.floor(Date.now() / 700) % 2 === 0, grab: !i.grounded }; }); window.__iv = setInterval(() => { for (let k = 0; k < 3; k++) g.tick(1 / 60, 1); if (g.ev().phase === 'wait') g.tap(); }, 50); });
  const mode = process.argv[2];
  if (mode === 'gifts') {
    const A = await mk('A', 'gifts'), B = await mk('B', 'race'); await B.evaluate(() => window.__game.rider(1));
    await A.evaluate(() => window.__game.join('testg' + 1)); await W(700); await B.evaluate(() => window.__game.join('testg1')); await W(1200);
    await look(A, 'A lobby'); await look(B, 'B lobby');
    await A.evaluate(() => document.getElementById('go').click()); await W(800); await drive(A); await drive(B); await W(9000);
    await A.evaluate(() => { const g = window.__game, r = g.rivXY()[0]; g.view && 0; }); await A.evaluate(() => window.__game.draw()); await A.screenshot({ path: 'ev50a.jpg', type: 'jpeg', quality: 80 });
    await look(A, 'A riding'); await B.evaluate(() => window.__game.goto(2860, 25)); await W(1500); await A.evaluate(() => window.__game.goto(2860, 25)); await W(6000);
    await look(A, 'A done'); await look(B, 'B done');
    await B.evaluate(() => document.querySelectorAll('#modes button')[1].click()); await W(500); await look(B, 'B tried to pick');
    await A.evaluate(() => { clearInterval(window.__iv); document.querySelectorAll('#modes button')[1].click(); }); await W(2500); console.log('A url', A.url(), 'B url', B.url());
  } else if (mode === 'air') {
    const A = await mk('A', 'air'), B = await mk('B', 'air');
    await A.evaluate(() => window.__game.join('testa1')); await W(700); await B.evaluate(() => window.__game.join('testa1')); await W(1200); await look(A, 'A lobby');
    await A.evaluate(() => document.getElementById('go').click()); await W(800); await drive(A); await drive(B);
    for (let i = 0; i < 14; i++) { await W(5000); const st = await A.evaluate(() => [window.__game.state(), Math.round(window.__game.info().s), document.getElementById('feed').textContent]); console.log(JSON.stringify(st)); if (st[0] === 'done') break; }
    await W(4000); await look(A, 'A done'); await look(B, 'B done');
  } else {
    const A = await mk('A', 'gifts'), B = await mk('B', 'race');
    await A.evaluate(() => document.querySelector('#room button').click()); await W(1500); await look(A, 'A quick alone');
    await B.evaluate(() => document.querySelector('#room button').click()); await W(1500); await look(A, 'A quick two'); await look(B, 'B quick two');
    await W(8500); await look(A, 'A after 8 s'); await look(B, 'B after 8 s');
    const C = await mk('C', 'race'); await C.evaluate(() => document.querySelector('#room button').click()); await W(2000); await look(C, 'C goes to next room');
  }
  await b.close();
})();
