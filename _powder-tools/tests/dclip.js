const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const base = process.argv[2] || 'http://localhost:8765';
  const p = await b.newPage(); await p.setViewport({ width: 420, height: 760, isMobile: true, hasTouch: true }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('nz-powder-rider', '0'); } catch (e) {} });
  await p.goto(base + '/powder/?mt=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 6000));
  await p.evaluate(() => document.querySelector('#danceclip').click());
  for (let i = 0; i < 12; i++) { await new Promise(r => setTimeout(r, 2000)); const d = await p.evaluate(() => [document.querySelector('#danceclip').textContent, JSON.stringify(window.__game.dance()), document.querySelector('#panel').hidden]); console.log(d.join(' | ')); if (/Share/.test(d[0])) break; }
  const v = await p.evaluate(async () => { const a = []; const o = URL.createObjectURL; return null; });
  await p.evaluate(() => { window.__sh = null; navigator.canShare = () => true; navigator.share = d => { window.__sh = d; return Promise.resolve(); }; document.querySelector('#danceclip').click(); });
  const r = await p.evaluate(async () => { const f = window.__sh.files[0]; const buf = new Uint8Array(await f.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i++) s += String.fromCharCode(buf[i]); return [f.name, f.type, f.size, window.__sh.text, btoa(s)]; });
  console.log(r.slice(0, 4).join(' | ')); fs.writeFileSync('/tmp/pt/dclip.' + r[0].split('.').pop(), Buffer.from(r[4], 'base64'));
  await p.screenshot({ path: '/tmp/pt/dclip_panel.png' }); await b.close();
})();
