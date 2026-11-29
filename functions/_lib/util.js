export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

// Accepts 0803..., 803..., +234803..., 234803... and returns 234XXXXXXXXXX or null.
export function normalisePhone(raw) {
  const d = String(raw || '').replace(/\D/g, '');
  let p = d;
  if (p.startsWith('234')) p = p.slice(3);
  if (p.startsWith('0')) p = p.slice(1);
  if (!/^[789][01]\d{8}$/.test(p)) return null;
  return '234' + p;
}

export async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text).trim().toLowerCase()));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const clean = (v, max = 300) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);

export async function audit(db, action, ref, before, after) {
  await db
    .prepare('INSERT INTO audit(action, ref, before, after) VALUES (?, ?, ?, ?)')
    .bind(action, ref ?? null, before ? JSON.stringify(before) : null, after ? JSON.stringify(after) : null)
    .run();
}

export function timingSafeEqual(a, b) {
  a = String(a); b = String(b);
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

// Current date/time in Nigeria (UTC+1, no daylight saving).
export const lagosNow = () => new Date(Date.now() + 3600 * 1000).toISOString().replace('T', ' ').slice(0, 19);
