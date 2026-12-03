/**
 * Guestbook API — Cloudflare Worker + KV (reference implementation).
 *
 *   GET  /entries  -> { entries: Entry[] }        newest first, max 100
 *   POST /entries  -> 201 { entry }  | 4xx { error }
 *        body: { name, message, website, elapsed }
 *
 * Bindings (wrangler.toml): KV namespace `GUESTBOOK`, var `ALLOWED_ORIGIN`
 * (one origin, or several separated by commas, or * for any).
 * See worker/README.md for setup.
 */

const MAX_ENTRIES = 100;
const RATE_WINDOW_S = 60; // one note per IP per minute
const DAILY_LIMIT = 5; // and at most five a day

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const list = (env.ALLOWED_ORIGIN || '*').split(',').map((o) => o.trim().replace(/\/$/, ''));
    const any = list.includes('*');
    const ok = any || list.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': any ? '*' : ok ? origin : list[0],
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    };
    const json = (body, status = 200, extra = {}) =>
      new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json', ...cors, ...extra },
      });

    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (url.pathname !== '/entries') return json({ error: 'Not found' }, 404);

    if (req.method === 'GET') {
      const entries = (await env.GUESTBOOK.get('entries', 'json')) || [];
      return json({ entries }, 200, { 'Cache-Control': 'public, max-age=30' });
    }

    if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
    if (!ok) return json({ error: 'Forbidden' }, 403);

    let body;
    try {
      body = await req.json();
    } catch {
      return json({ error: 'Invalid request.' }, 400);
    }

    const name = clean(body.name, 40);
    const message = clean(body.message, 280);

    // Spam checks. Bots fill the hidden field or submit instantly; pretend it worked.
    if (body.website || Number(body.elapsed) < 2500) return json({ entry: null }, 201);
    if (!name || name.length < 1) return json({ error: 'Add a name.' }, 400);
    if (!message || message.length < 2) return json({ error: 'Write a short note.' }, 400);
    if (/https?:\/\/|www\./i.test(message + name)) return json({ error: 'Links are switched off.' }, 400);

    // Rate limit on a hash of the IP (the IP itself is never stored).
    const ip = req.headers.get('CF-Connecting-IP') || 'unknown';
    const key = await sha256(ip + (env.SALT || ''));
    if (await env.GUESTBOOK.get(`rl:${key}`)) return json({ error: 'Give it a minute.' }, 429);
    const dayKey = `day:${key}:${new Date().toISOString().slice(0, 10)}`;
    const today = Number((await env.GUESTBOOK.get(dayKey)) || 0);
    if (today >= DAILY_LIMIT) return json({ error: "That's enough notes for today." }, 429);

    const entry = { id: crypto.randomUUID(), name, message, createdAt: new Date().toISOString() };
    const entries = (await env.GUESTBOOK.get('entries', 'json')) || [];
    entries.unshift(entry);
    await env.GUESTBOOK.put('entries', JSON.stringify(entries.slice(0, MAX_ENTRIES)));
    await env.GUESTBOOK.put(`rl:${key}`, '1', { expirationTtl: RATE_WINDOW_S });
    await env.GUESTBOOK.put(dayKey, String(today + 1), { expirationTtl: 86400 });

    return json({ entry }, 201);
  },
};

function clean(v, max) {
  if (typeof v !== 'string') return '';
  return v
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

async function sha256(s) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
