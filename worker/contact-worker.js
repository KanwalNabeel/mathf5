/*
  Mathf5 contact form: a Cloudflare Worker.

  The page posts the form here. The Worker checks the request, checks the Turnstile token with
  Cloudflare, and then sends the message with Resend. Nothing secret is in this file.

  Secrets (set them in Cloudflare: Worker, Settings, Variables and Secrets, type "Secret"):
    TURNSTILE_SECRET   the secret key of your Turnstile widget
    RESEND_API_KEY     a Resend key that can only send email
    TO_EMAIL           the inbox that receives the messages (stays private, never sent to the page)
  Plain variable (not secret, optional):
    FROM_EMAIL         the verified sender, for example: Mathf5 <hello@mathf5.com>
                       Until the domain is verified in Resend this falls back to Resend's test sender.
  Optional binding (makes the limit exact across visits): a KV namespace bound as RL.
*/

const ALLOWED_ORIGINS = ['https://kanwalnabeel.github.io', 'https://mathf5.com', 'https://www.mathf5.com'];
const ALLOWED_HOSTNAMES = ['kanwalnabeel.github.io', 'mathf5.com', 'www.mathf5.com'];
const KINDS = { question: 'A question', mistake: 'A mistake in a lesson or question', idea: 'An idea or suggestion', other: 'Something else' };
const LIMITS = { name: 80, email: 254, topic: 120, messageMin: 10, messageMax: 1000, body: 6000 };
const PER_IP_PER_HOUR = 4;       /* one visitor can send this many messages an hour */
const PER_DAY = 40;              /* all visitors together, to stay inside the free Resend plan */
const TEST_SENDER = 'Mathf5 <onboarding@resend.dev>';

/* ---- small helpers ---- */
const memory = new Map();        /* used when no KV namespace is bound; each Worker instance counts for itself */
const clean = s => String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u2028-\u202E\u2066-\u2069]/g, '').trim();
const oneLine = s => clean(s).replace(/[\r\n\t]+/g, ' ');
const EMAIL = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]{2,}$/;

const corsFor = origin => ({
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '600',
  'Vary': 'Origin',
});
const reply = (status, data, origin) => new Response(status === 204 ? null : JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...(origin ? corsFor(origin) : {}) },
});
const fail = (status, code, message, origin, field) => reply(status, { ok: false, code, message, ...(field ? { field } : {}) }, origin);

const sha = async text => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('');

/* count one more try; returns true while the visitor is still inside the limit */
async function underLimit(env, key, max, seconds) {
  const bucket = Math.floor(Date.now() / 1000 / seconds), k = `${key}:${bucket}`;
  if (env.RL) {
    const n = parseInt(await env.RL.get(k) || '0', 10);
    if (n >= max) return false;
    await env.RL.put(k, String(n + 1), { expirationTtl: Math.max(60, seconds * 2) });
    return true;
  }
  const now = Date.now();
  for (const [mk, v] of memory) if (v.until < now) memory.delete(mk);               /* forget finished windows */
  const e = memory.get(k) || { n: 0, until: now + seconds * 1000 };
  if (e.n >= max) return false;
  e.n++; memory.set(k, e);
  return true;
}

async function checkTurnstile(env, token, ip) {
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: token, ...(ip ? { remoteip: ip } : {}) }),
    });
    const j = await r.json();
    return !!j.success && ALLOWED_HOSTNAMES.includes(j.hostname);
  } catch (_) { return false; }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const okOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : null;

    if (request.method === 'OPTIONS') return okOrigin ? reply(204, null, okOrigin) : reply(403, { ok: false, code: 'origin' }, null);
    if (request.method !== 'POST') return reply(405, { ok: false, code: 'method' }, okOrigin);
    if (!okOrigin) return reply(403, { ok: false, code: 'origin', message: 'This form can only be used from the Mathf5 website.' }, null);
    if (!env.TURNSTILE_SECRET || !env.RESEND_API_KEY || !env.TO_EMAIL) return fail(503, 'setup', 'The contact form is not switched on yet. Please try again later.', okOrigin);

    /* 1. the shape of the request */
    if (!(request.headers.get('Content-Type') || '').toLowerCase().includes('application/json')) return fail(415, 'type', 'The message could not be read. Please reload the page and try again.', okOrigin);
    if (+(request.headers.get('Content-Length') || 0) > LIMITS.body) return fail(413, 'size', 'That message is too large.', okOrigin);
    let raw; try { raw = await request.text(); } catch (_) { return fail(400, 'read', 'The message could not be read. Please try again.', okOrigin); }
    if (raw.length > LIMITS.body) return fail(413, 'size', 'That message is too large.', okOrigin);
    let d; try { d = JSON.parse(raw); } catch (_) { return fail(400, 'json', 'The message could not be read. Please reload the page and try again.', okOrigin); }
    if (!d || typeof d !== 'object' || Array.isArray(d)) return fail(400, 'json', 'The message could not be read. Please reload the page and try again.', okOrigin);

    /* 2. a robot filled the hidden field: pretend it worked and send nothing */
    if (typeof d.website === 'string' && d.website.trim()) return reply(200, { ok: true }, okOrigin);

    /* 3. check every field */
    for (const k of ['name', 'email', 'message', 'kind', 'turnstileToken']) if (typeof d[k] !== 'string') return fail(400, 'invalid', 'Please fill in every field and try again.', okOrigin);
    if (d.topic != null && typeof d.topic !== 'string') return fail(400, 'invalid', 'Please check the topic and try again.', okOrigin, 'topic');
    const name = oneLine(d.name), email = oneLine(d.email), topic = oneLine(d.topic || ''), message = clean(d.message).replace(/\r\n?/g, '\n');
    if (!name || name.length > LIMITS.name) return fail(400, 'invalid', 'Write your name, up to 80 letters.', okOrigin, 'name');
    if (email.length > LIMITS.email || !EMAIL.test(email)) return fail(400, 'invalid', 'This email does not look right. It should look like name@example.com.', okOrigin, 'email');
    if (!(d.kind in KINDS)) return fail(400, 'invalid', 'Choose what the message is about.', okOrigin, 'kind');
    if (topic.length > LIMITS.topic) return fail(400, 'invalid', 'The topic is too long.', okOrigin, 'topic');
    if (message.length < LIMITS.messageMin) return fail(400, 'invalid', 'Write a few words so we can help. At least 10 letters.', okOrigin, 'message');
    if (message.length > LIMITS.messageMax) return fail(400, 'invalid', 'Your message is too long. Please keep it under 1000 letters.', okOrigin, 'message');
    const token = d.turnstileToken.trim();
    if (!token || token.length > 2048) return fail(400, 'turnstile', 'Please complete the check below the message and send again.', okOrigin);

    /* 4. limit abuse */
    const ip = request.headers.get('CF-Connecting-IP') || '';
    const who = await sha(`mathf5:${ip}`);
    if (!(await underLimit(env, `ip:${who}`, PER_IP_PER_HOUR, 3600))) return fail(429, 'rate', 'You have sent several messages already. Please try again in an hour.', okOrigin);
    if (!(await underLimit(env, 'all', PER_DAY, 86400))) return fail(429, 'busy', 'We have had many messages today. Please try again tomorrow.', okOrigin);

    /* 5. ask Cloudflare whether a real person solved the check (the server decides, not the page) */
    if (!(await checkTurnstile(env, token, ip))) return fail(400, 'turnstile', 'The check did not pass or has expired. Please complete it again and send.', okOrigin);

    /* 6. send with Resend: a verified sender, and the visitor's address as Reply-To */
    const text = `${KINDS[d.kind]}${topic ? ` (${topic})` : ''}\n\n${message}\n\nFrom: ${name} <${email}>`;
    let r;
    try {
      r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.FROM_EMAIL || TEST_SENDER,
          to: [env.TO_EMAIL],
          reply_to: email,
          subject: `Mathf5: ${KINDS[d.kind]}${topic ? ' - ' + topic : ''} (from ${name})`.slice(0, 200),
          text,
        }),
      });
    } catch (_) { return fail(502, 'send', 'The message could not be sent right now. Please try again in a minute.', okOrigin); }
    if (!r.ok) {
      console.error('resend', r.status);       /* the status only: no names, emails or messages in the logs */
      return fail(502, 'send', 'The message could not be sent right now. Please try again in a minute.', okOrigin);
    }
    return reply(200, { ok: true }, okOrigin);
  },
};
