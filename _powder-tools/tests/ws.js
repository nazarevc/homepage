const WebSocket = globalThis.WebSocket || require('ws');
const mk = (n) => new Promise((res) => { const w = new (require('ws'))('wss://nazare.io/api/room/zz' + process.argv[2] + '?n=' + n + '&r=0&mt=0', { headers: { origin: 'https://nazare.io' } }); w.log = []; w.on('message', (d) => w.log.push(String(d).slice(0, 160))); w.on('open', () => res(w)); w.on('error', (e) => { console.log('ERR', e.message); res(null); }); });
(async () => { const a = await mk('Test%20A'); const b = await mk('Test%20B'); if (!a || !b) return process.exit(1);
  await new Promise(r => setTimeout(r, 500)); a.send(JSON.stringify({ t: 'go' })); a.send(JSON.stringify({ t: 's', d: [1, 2, 3, 4, 5, 6, 7, 0] })); b.send(JSON.stringify({ t: 'push', to: 0 }));
  await new Promise(r => setTimeout(r, 800)); console.log('A', a.log.join('\n  ')); console.log('B', b.log.join('\n  ')); a.close(); b.close(); })();
