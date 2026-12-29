// Live race rooms for Powder Run. One Durable Object per room code, on nazare.io/api/room/<code>.
// The room keeps who is in it and relays what each rider sends to the others. Each phone works out its own rider;
// the room never decides where a rider is. It keeps nothing after the last rider leaves.
//   a rider sends:  {t:'s', d:[...]}  own state, about 10 a second, passed on as {t:'s', i:slot, d}
//                   {t:'go'}          host only, two riders or more: start the race for all
//                   {t:'push', to}    I pushed the rider in that slot     {t:'crash', to}  we ran into each other
//                   {t:'fin', time, score}   my finish                    {t:'again'}      host only: back to the lobby
//                   {t:'ev', ev}      host only, in the lobby: pick the event (race, air, gifts)
//                   {t:'j', k, p}     Big Air: my points for jump k, passed on with my slot
//   A room whose code starts with "quick" is a public room: it starts by itself 8 seconds after a second rider is in.
//   the room sends: {t:'hi', you, ...room}, {t:'room', host, phase, mt, list}, {t:'go', wait}, {t:'push'|'crash', from}, {t:'res', list}
const MAX = 4, ORIGINS = ['https://nazare.io', 'https://www.nazare.io'];
function clean(n) { return String(n || '').replace(/[^\w .\-']/g, '').trim().slice(0, 24) || 'Rider'; }

export class Room {
  constructor(state, env) { this.env = env; this.slots = new Array(MAX).fill(null); this.phase = 'lobby'; this.mt = 0; this.ev = 'race'; this.res = []; this.quick = false; this.auto = null; }
  list() { return this.slots.map((p, i) => p && { i, n: p.n, r: p.r, k: p.k ? 1 : 0 }).filter(Boolean); }
  host() { return this.slots.findIndex(Boolean); }
  send(p, m) { try { p.ws.send(typeof m === 'string' ? m : JSON.stringify(m)); } catch (e) {} }
  all(m, but) { const t = JSON.stringify(m); this.slots.forEach((p, i) => { if (p && i !== but) this.send(p, t); }); }
  room() { return { t: 'room', host: this.host(), phase: this.phase, mt: this.mt, ev: this.ev, quick: this.quick, soon: this.auto ? Math.max(0, this.autoAt - Date.now()) : 0, list: this.list() }; }
  start() { if (this.auto) { clearTimeout(this.auto); this.auto = null; } if (this.phase === 'race' || this.list().length < 2) return; this.phase = 'race'; this.t0 = Date.now(); this.res = []; this.slots.forEach((x) => { if (x) x.racing = true; }); this.all({ t: 'go', wait: 4000, list: this.list() }); }
  plan() {      // a public room: count down when two are in, stop when one is left
    if (!this.quick) return; const ok = this.phase === 'lobby' && this.list().length > 1;
    if (ok && !this.auto) { this.autoAt = Date.now() + 8000; this.auto = setTimeout(() => { this.auto = null; this.start(); }, 8000); } else if (!ok && this.auto) { clearTimeout(this.auto); this.auto = null; }
  }
  async fetch(req) {
    const o = req.headers.get('origin'), dev = this.env.DEV === '1';
    if (req.headers.get('upgrade') !== 'websocket') return new Response('room', { status: 426 });
    if (!dev && !ORIGINS.includes(o)) return new Response('origin', { status: 403 });
    const q = new URL(req.url).searchParams, i = this.slots.indexOf(null);
    if (i < 0) return new Response('full', { status: 409 });
    const pair = new WebSocketPair(), ws = pair[1]; ws.accept();
    this.stale();
    // A rider on the other mountain: tell the game which one, take no place. The game loads that mountain and joins again.
    if (this.host() >= 0 && (['1', '2', '3'].includes(q.get('mt')) ? +q.get('mt') : 0) !== this.mt) { try { ws.send(JSON.stringify(Object.assign(this.room(), { t: 'hi', you: -1 }))); ws.close(1000, 'mt'); } catch (e) {} return new Response(null, { status: 101, webSocket: pair[0] }); }
    if (this.host() < 0) { this.mt = ['1', '2', '3'].includes(q.get('mt')) ? +q.get('mt') : 0; this.quick = /\/quick[a-z0-9]*\/?$/.test(new URL(req.url).pathname); this.ev = !this.quick && ['air', 'gifts'].includes(q.get('ev')) ? q.get('ev') : 'race'; this.phase = 'lobby'; this.res = []; }
    const p = { ws, n: clean(q.get('n')), r: ['1', '2', '3'].includes(q.get('r')) ? +q.get('r') : 0, k: q.get('k') === '1' ? 1 : 0, n0: 0, w0: 0, racing: false };
    this.slots[i] = p; this.plan();
    this.send(p, Object.assign(this.room(), { t: 'hi', you: i })); this.all(this.room(), i);
    ws.addEventListener('message', (e) => this.got(i, p, e.data));
    const bye = () => { if (this.slots[i] !== p) return; this.slots[i] = null; if (this.host() < 0) { this.phase = 'lobby'; this.res = []; this.plan(); } else { this.plan(); this.all(this.room()); this.done(); } };
    ws.addEventListener('close', bye); ws.addEventListener('error', bye);
    return new Response(null, { status: 101, webSocket: pair[0] });
  }
  got(i, p, data) {
    if (typeof data !== 'string' || data.length > 400) return;
    const now = Date.now(); if (now - p.w0 > 1000) { p.w0 = now; p.n0 = 0; } if (++p.n0 > 40) return;      // at most 40 messages a second from one rider
    this.stale();
    let m; try { m = JSON.parse(data); } catch (e) { return; } if (!m || typeof m !== 'object') return;
    if (m.t === 's') { if (Array.isArray(m.d) && m.d.length <= 10 && m.d.every((v) => typeof v === 'number' && isFinite(v))) this.all({ t: 's', i, d: m.d }, i); return; }
    if (m.t === 'push' || m.t === 'crash') { const to = this.slots[m.to | 0]; if (to && (m.to | 0) !== i && this.phase === 'race') this.send(to, { t: m.t, from: i }); return; }
    if (m.t === 'go' && i === this.host() && !this.quick) { this.start(); return; }
    if (m.t === 'ev' && i === this.host() && !this.quick && this.phase === 'lobby' && ['race', 'air', 'gifts'].includes(m.ev)) { this.ev = m.ev; this.res = []; this.all(this.room()); return; }
    if (m.t === 'j' && this.phase === 'race') { this.all({ t: 'j', i, k: m.k | 0, p: Math.floor(+m.p) || 0 }, i); return; }
    if (m.t === 'fin' && this.phase === 'race' && p.racing) { p.racing = false; const time = +m.time, score = +m.score; if (!(time > 5 && time < 3600) || !(score >= 0 && score < 2e7)) { this.done(); return; } this.res.push({ i, n: p.n, time: Math.round(time * 100) / 100, score: Math.floor(score) }); this.res.sort(this.ev === 'race' ? (a, b) => a.time - b.time : (a, b) => b.score - a.score); this.all({ t: 'res', list: this.res }); this.done(); return; }
    if (m.t === 'again' && i === this.host() && !this.quick) { this.phase = 'lobby'; this.res = []; this.all(this.room()); return; }
    if (m.t === 'me') { p.r = [1, 2, 3].includes(m.r) ? m.r : 0; p.k = m.k === 1 ? 1 : 0; this.all(this.room()); }
  }
  stale() { if (this.phase === 'race' && Date.now() - this.t0 > 360000) { this.slots.forEach((x) => { if (x) x.racing = false; }); this.phase = 'lobby'; this.plan(); this.all(this.room()); } }   // a race is over after 6 minutes, whoever is still out
  done() { if (this.phase === 'race' && !this.slots.some((x) => x && x.racing)) { this.phase = 'lobby'; this.plan(); this.all(this.room()); } }
}
