const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('https://nazare.io/powder/?manual=1&mt=0', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const rd = () => p.evaluate(() => document.getElementById('board').innerText.replace(/\n/g, ' '));
  await p.evaluate(() => { const g = window.__game; g.mode('race'); g.start(); g.bot(() => ({})); g.tick(1/60, 1900); g.goto(g.course.FINISH - 60, 20); let n = 0; while (document.getElementById('panel').hidden && n++ < 6000) g.tick(1/60, 1); });
  await new Promise(r => setTimeout(r, 4000)); console.log('race:', await rd(), '|', await p.evaluate(() => document.getElementById('sheet').innerText.replace(/\n/g, ' ').slice(0, 90)));
  await p.evaluate(() => window.__game.mode('gifts')); await new Promise(r => setTimeout(r, 2500)); console.log('presents:', (await rd()).slice(0, 80));
  await p.evaluate(() => window.__game.mode('air')); await new Promise(r => setTimeout(r, 2500)); console.log('air:', (await rd()).slice(0, 80));
  const q = await b.newPage(); q.on('pageerror', e => console.log('PAGEERR', e.message)); await q.goto('https://nazare.io/scores/?t=' + Date.now(), { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 3000));
  console.log(await q.evaluate(() => [...document.querySelectorAll('section')].map(s => s.querySelector('h2').textContent + ': ' + s.querySelector('ol').innerText.replace(/\n/g, ' ').slice(0, 60)).join('\n')));
  await b.close();
})();
