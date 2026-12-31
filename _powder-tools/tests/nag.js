const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 600, height: 520 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluateOnNewDocument(() => { window.__said = []; const S = window.speechSynthesis; if (S) { S.speak = u => window.__said.push(u.text); S.cancel = () => {}; } });
  await p.goto('https://nazare.io/powder/?manual&ev=air&mt=1&ski=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4000));
  const d = await p.evaluate(() => { const g = window.__game, log = []; g.start(); g.weather(0);
    for (const gd of ['u', 'u', 'u', 'd', 'u']) { g.goto(80, 20); g.bot(() => ({ jump: true })); g.tick(1 / 60, 30); g.bot(() => ({})); g.tick(1 / 60, 6); g.bot(() => ({ grab: true, gdir: gd })); g.tick(1 / 60, 24); g.bot(() => ({})); g.tick(1 / 60, 2); log.push(gd + ': ' + document.querySelector('#feed').textContent); g.tick(1 / 60, 150); log.push('  chain: ' + (document.querySelector('#chain') || {}).textContent); }
    return [log, window.__said]; });
  console.log(d[0].join('\n')); console.log('spoken', JSON.stringify(d[1])); await b.close();
})();
