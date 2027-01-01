// Score store for the nazare.io games (Sleigh Surf, Powder Run). Runs on nazare.io/api/scores/*.
// The same Worker passes nazare.io/api/room/<code> to the race rooms in room.js.
//   GET  /api/scores/<game>   the top 20, one row per player: [{n, s, d, u}]
//   POST /api/scores/<game>   body {rows: [{n, s, d, u}]} (up to 20 rows); answers with the new top 20
// The store only adds. A post can add a player or raise a player's score. Nothing a client sends can
// lower a score, remove a row or replace the list.
const CAPS = { sleigh: 50000, powder: 20000000, sleighpv: 50000, powderpv: 20000000, powderair: 20000000, powderairpv: 20000000, powderpipe: 10000, powderpipepv: 10000, powderslope: 10000, powderslopepv: 10000,
  powderrace: 1000000, powderracepv: 1000000, powderracebx: 1000000, powderracebxpv: 1000000, powderraceday: 1000000, powderracedaypv: 1000000, powderracecanyon: 1000000, powderracecanyonpv: 1000000, powderracetokyo: 1000000, powderracetokyopv: 1000000, powderraceaspen: 1000000, powderraceaspenpv: 1000000, powderracesnowbird: 1000000, powderracesnowbirdpv: 1000000, powderracesapporo: 1000000, powderracesapporopv: 1000000 };   // race boards hold a time: 1,000,000 minus hundredths of a second   // "pv" boards are for tests
const ORIGINS = ['https://nazare.io', 'https://www.nazare.io'];
const WINDOW = 600000, MAX_ROWS_PER_WINDOW = 80;

function clean(n) { return String(n || '').replace(/[^\w .\-']/g, '').trim().slice(0, 24); }

function reply(body, status, req) {
  const h = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
  const o = req.headers.get('origin');
  if (o && ORIGINS.includes(o)) { h['access-control-allow-origin'] = o; h['vary'] = 'origin'; }
  return new Response(JSON.stringify(body), { status, headers: h });
}

async function top(env, game) {
  const r = await env.DB.prepare('SELECT n, s, d, u FROM scores WHERE game = ?1 ORDER BY s DESC, d ASC LIMIT 60').bind(game).all();
  const rows = r.results || [], named = {};
  rows.forEach((x) => { if (x.u && !(named[x.n] >= x.s)) named[x.n] = x.s; });
  // A row from before ids existed is hidden once the same name has a row with an id and at least that score.
  return rows.filter((x) => x.u || !(named[x.n] >= x.s)).slice(0, 20).map((x) => (x.u ? x : { n: x.n, s: x.s, d: x.d }));
}

function check(r, cap, now) {
  if (!r || typeof r !== 'object' || typeof r.n !== 'string') return null;
  const n = clean(r.n), s = r.s;
  if (!n || typeof s !== 'number' || s !== Math.floor(s) || s < 0 || s >= cap) return null;
  const u = typeof r.u === 'string' && /^[a-z0-9]{1,8}$/.test(r.u) ? r.u : '';
  let d = typeof r.d === 'number' && isFinite(r.d) ? Math.floor(r.d) : now;
  if (d <= 0 || d > now + 60000) d = now;
  return { n, s, d, u, pid: u || 'n:' + n };
}

async function allowed(env, req, count, now) {
  const ip = req.headers.get('cf-connecting-ip') || '';
  const dig = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('nz-scores:' + ip));
  const k = Array.from(new Uint8Array(dig).slice(0, 8)).map((b) => b.toString(16).padStart(2, '0')).join('');
  const w = Math.floor(now / WINDOW);
  const r = await env.DB.prepare('INSERT INTO hits (k, w, c) VALUES (?1, ?2, ?3) ON CONFLICT (k, w) DO UPDATE SET c = c + ?3 RETURNING c').bind(k, w, count).first();
  if (Math.random() < 0.02) await env.DB.prepare('DELETE FROM hits WHERE w < ?1').bind(w - 1).run();
  return !r || r.c <= MAX_ROWS_PER_WINDOW;
}

const DAILY = /^powderd(pv)?20\d{6}$/;      // Powder Run daily run: one board per day, named by the date
export { Room } from './room.js';
export { Hill } from './asi.js';
import { live } from './asi.js';

export default {
  async fetch(req, env) {
    if (/^\/(asi-tricky-terminus|tricky-c043b34ea8)\/slope/.test(new URL(req.url).pathname)) return live(req, env);
    const rm = /^\/api\/room\/([a-z0-9]{4,8})\/?$/.exec(new URL(req.url).pathname);
    if (rm) return env.ROOMS.get(env.ROOMS.idFromName(rm[1])).fetch(req);
    const m = /^\/api\/scores\/([a-z0-9]+)\/?$/.exec(new URL(req.url).pathname);
    const game = m && (Object.prototype.hasOwnProperty.call(CAPS, m[1]) || DAILY.test(m[1])) ? m[1] : '';
    if (!game) return reply({ error: 'not found' }, 404, req);
    try {
      if (req.method === 'GET') return reply(await top(env, game), 200, req);
      if (req.method === 'OPTIONS') {
        const o = req.headers.get('origin'), h = { 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' };
        if (o && ORIGINS.includes(o)) h['access-control-allow-origin'] = o;
        return new Response(null, { status: 204, headers: h });
      }
      if (req.method !== 'POST') return reply({ error: 'method' }, 405, req);
      const o = req.headers.get('origin');
      if (o && !ORIGINS.includes(o)) return reply({ error: 'origin' }, 403, req);
      const text = await req.text();
      if (text.length > 4000) return reply({ error: 'too large' }, 413, req);
      let body; try { body = JSON.parse(text); } catch (e) { return reply({ error: 'json' }, 400, req); }
      const list = body && Array.isArray(body.rows) ? body.rows : null;
      if (!list || !list.length || list.length > 20) return reply({ error: 'rows' }, 400, req);
      const now = Date.now(), rows = list.map((r) => check(r, (CAPS[game] || 20000000), now)).filter(Boolean);
      if (!rows.length) return reply({ error: 'rows' }, 400, req);
      if (!(await allowed(env, req, rows.length, now))) return reply({ error: 'slow down' }, 429, req);
      // Add the player, or raise the player's score. A lower score changes nothing.
      const put = env.DB.prepare('INSERT INTO scores (game, pid, n, s, d, u) VALUES (?1, ?2, ?3, ?4, ?5, ?6) ' +
        'ON CONFLICT (game, pid) DO UPDATE SET n = excluded.n, s = excluded.s, d = CASE WHEN excluded.s > scores.s THEN excluded.d ELSE scores.d END ' +
        'WHERE excluded.s >= scores.s');
      await env.DB.batch(rows.map((r) => put.bind(game, r.pid, r.n, r.s, r.d, r.u)));
      return reply(await top(env, game), 200, req);
    } catch (e) {
      return reply({ error: 'store' }, 500, req);
    }
  }
};
