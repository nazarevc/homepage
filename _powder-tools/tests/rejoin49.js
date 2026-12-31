const puppeteer = require('puppeteer-core');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const code = 'zr' + Math.floor(Math.random() * 90000 + 10000);
  const open = async (tag) => { const c = await b.createBrowserContext(); const p = await c.newPage(); p.on('pageerror', e => console.log('PAGEERR', tag, e.message));
    await p.evaluateOnNewDocument(() => { const O = window.WebSocket; window.__ws = []; window.WebSocket = function (u) { const w = new O(u); window.__ws.push(w); return w; }; window.WebSocket.prototype = O.prototype; });
    await p.goto('https://nazare.io/powder/?manual=1&room=' + code, { waitUntil: 'load' }); return p; };
  const look = async (p, tag) => console.log(tag, JSON.stringify(await p.evaluate(() => [location.search, document.getElementById('go').textContent, document.getElementById('toast').textContent, document.getElementById('room').innerText.replace(/\n/g, ' | '), window.__ws.length])));
  const A = await open('A'); await W(3000); const B = await open('B'); await W(3000);
  await A.evaluate(() => window.__ws[window.__ws.length - 1].close()); await W(300); await look(A, 'A just dropped'); await look(B, 'B sees');
  await W(3000); await look(A, 'A 3 s later'); await look(B, 'B 3 s later');
  await A.reload({ waitUntil: 'load' }); await W(3500); await look(A, 'A after page reload'); await look(B, 'B');
  await b.close();
})();
