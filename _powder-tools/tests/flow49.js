const puppeteer = require('puppeteer-core');
const W = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (q, tag) => { const c = await b.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', tag, e.message)); await p.goto('https://nazare.io/powder/?' + q, { waitUntil: 'load' });
    await p.evaluate(() => { window.__t = []; new MutationObserver(() => { const t = document.getElementById('toast').textContent; if (t && window.__t[window.__t.length - 1] !== t) window.__t.push(t); }).observe(document.getElementById('toast'), { childList: true, subtree: true, characterData: true }); }); return p; };
  const look = async (p, tag) => console.log(tag, JSON.stringify(await p.evaluate(() => [location.search, document.getElementById('go').textContent, window.__t.splice(0), document.getElementById('room').innerText.replace(/\n/g, ' | '), window.__game.state()])));
  const A = await open('manual=1&ev=gifts&mt=0', 'A'); await W(2500);
  await A.evaluate(() => document.querySelector('#room button').click()); await W(3500); await look(A, '1 A made room');
  const code = await A.evaluate(() => /room=(\w+)/.exec(location.search)[1]);
  await A.evaluate(() => document.getElementById('go').click()); await W(1200); await look(A, '2 A pressed alone');
  let B = await open('ev=air&mt=1&room=' + code, 'B'); await W(9000);
  await B.evaluate(() => { window.__t = window.__t || []; if (!window.__o) { window.__o = 1; new MutationObserver(() => { const t = document.getElementById('toast').textContent; if (t) window.__t.push(t); }).observe(document.getElementById('toast'), { childList: true, subtree: true }); } });
  await look(A, '3 A after B (day, Big Air) opens link'); await look(B, '3 B');
  await A.setOfflineMode(true); await W(2500); await look(A, '4 A offline'); await look(B, '4 B sees'); await A.setOfflineMode(false); await W(6000); await look(A, '4 A back'); await look(B, '4 B after A back');
  // whoever is host starts
  for (const p of [A, B]) await p.evaluate(() => { if (document.getElementById('go').textContent === 'Start the race') document.getElementById('go').click(); }); await W(2500);
  await look(A, '5 A started'); await look(B, '5 B started');
  const C = await open('room=' + code, 'C'); await W(4000); await look(C, '6 C late'); await look(A, '6 A');
  await B.close(); await W(2500); await look(A, '7 A after B gone'); await look(C, '7 C after B gone');
  await b.close();
})();
