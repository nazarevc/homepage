const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const u of ['powder/?manual&mt=0', 'sleigh/?manual=1']) { const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.goto('http://localhost:8765/' + u, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
    const out = []; const nm = () => p.evaluate(() => [document.getElementById('name').textContent, localStorage.getItem('nz-sleigh-name'), window.__game && window.__game.state ? window.__game.state() : '']);
    out.push(await nm());
    for (const t of ['Seven <b>7</b>!!', 'sh1t', 'a  s s hole', '']) { await p.evaluate(() => [].find.call(document.querySelectorAll('.who button'), x => /name$/.test(x.textContent) && x.id !== 'reroll').click()); await p.keyboard.down('Control'); await p.keyboard.press('a'); await p.keyboard.up('Control'); await p.keyboard.press('Backspace'); await p.keyboard.type(t + ' '); await p.keyboard.press('Enter'); await new Promise(r => setTimeout(r, 300)); out.push(await nm()); }
    await p.reload({ waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500)); out.push(await nm()); console.log(u, JSON.stringify(out)); await p.close(); }
  await b.close();
})();
