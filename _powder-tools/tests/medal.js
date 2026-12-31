const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780, hasTouch: true, isMobile: true }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual&mt=0&ev=race', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const info = () => p.evaluate(() => [location.search, document.getElementById('medals').textContent, document.getElementById('circ').innerText, [...document.querySelectorAll('#riders button')].map(b => b.hidden ? '-' : b.textContent).join('/'), document.getElementById('go').textContent, document.getElementById('sheet').innerText.replace(/\n/g, ' ').slice(-120)]);
  console.log(JSON.stringify(await info()));
  await Promise.all([p.waitForNavigation({ waitUntil: 'load' }), p.evaluate(() => document.querySelector('#circ button').click())]); await new Promise(r => setTimeout(r, 2500));
  for (let k = 0; k < 4; k++) {
    console.log(JSON.stringify((await info()).slice(0, 3)));
    await p.evaluate(() => { const g = window.__game; g.start(); g.bot(() => ({})); let n = 0;
      if (/ev=air/.test(location.search)) { while (g.state() === 'play' && n++ < 14000) { g.tick(1/60, 1); if (g.ev().phase === 'wait' && n % 30 === 0) g.tap(); } } else { g.tick(1/60, 300); g.goto(g.course.FINISH - 60, 20); }
      n = 0; while (document.getElementById('panel').hidden && n++ < 6000) g.tick(1/60, 1); g.tick(1/60, 100); });
    console.log(JSON.stringify((await info()).slice(3)));
    await Promise.all([p.waitForNavigation({ waitUntil: 'load' }), p.evaluate(() => document.getElementById('go').click())]); await new Promise(r => setTimeout(r, 2500));
  }
  console.log(JSON.stringify(await info())); await p.screenshot({ path: '/tmp/pt/medal.jpg', quality: 75, type: 'jpeg' });
  await b.close();
})();
