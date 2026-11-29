// Receives an order from the sales page, saves it, alerts the owner and tells Meta.
import { config, quote, FREE_CITIES } from '../_lib/config.js';
import { json, normalisePhone, clean, audit, lagosNow } from '../_lib/util.js';
import { notifyOrder } from '../_lib/notify.js';
import { sendEvent } from '../_lib/capi.js';

const CITIES = [...FREE_CITIES, 'Other'];

export async function onRequestPost({ request, env, waitUntil }) {
  let b;
  try { b = await request.json(); } catch { return json({ error: 'Bad request' }, 400); }

  // Spam traps: a hidden field bots fill, and a form filled in under 3 seconds.
  if (b.company || (b.t && Date.now() - Number(b.t) < 3000)) return json({ ok: true, ref: 'HW-0000' });

  const cfg = config(env);
  const name = clean(b.name, 80);
  const phone = normalisePhone(b.phone);
  const city = CITIES.includes(b.city) ? b.city : null;
  const state = clean(b.state, 40);
  const address = clean(b.address, 300);
  const landmark = clean(b.landmark, 120);
  const qty = Math.min(Math.max(parseInt(b.qty, 10) || 1, 1), cfg.maxQty);

  const errors = {};
  if (name.length < 3) errors.name = 'Enter your full name.';
  if (!phone) errors.phone = 'Enter a valid Nigerian phone number.';
  if (!city) errors.city = 'Choose your city.';
  if (city === 'Other' && state.length < 2) errors.state = 'Enter your state.';
  if (address.length < 10) errors.address = 'Enter your full delivery address.';
  if (Object.keys(errors).length) return json({ error: 'Check the form', errors }, 422);

  const q = quote(cfg, city, qty);
  const n = await env.DB.prepare("UPDATE counters SET value = value + 1 WHERE name = 'order' RETURNING value").first('value');
  const ref = `HW-${n}`;

  const o = {
    ref, created_at: lagosNow(), name, phone, city, state: city === 'Other' ? state : null, address, landmark,
    qty, unit_price: cfg.unitPrice, delivery_fee: q.deliveryFee, total: q.total, unit_cost: cfg.unitCost,
    payment_mode: q.paymentMode, source: clean(b.source, 120), fbp: clean(b.fbp, 120), fbc: clean(b.fbc, 200),
    client_ip: request.headers.get('cf-connecting-ip') || '', user_agent: clean(request.headers.get('user-agent'), 300),
  };

  await env.DB.prepare(`INSERT INTO orders (ref, created_at, name, phone, city, state, address, landmark, qty, unit_price,
      delivery_fee, total, unit_cost, payment_mode, source, fbp, fbc, client_ip, user_agent)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .bind(o.ref, o.created_at, o.name, o.phone, o.city, o.state, o.address, o.landmark, o.qty, o.unit_price,
      o.delivery_fee, o.total, o.unit_cost, o.payment_mode, o.source, o.fbp, o.fbc, o.client_ip, o.user_agent)
    .run();
  await audit(env.DB, 'order.create', ref, null, { total: o.total, city: o.city, qty: o.qty });

  // Alerts and Meta events run after the reply, so the buyer never waits.
  const after = (async () => {
    const r = await notifyOrder(env, o, cfg);
    const c = await sendEvent(env, 'Lead', o, o.total).catch(() => 'error');
    await audit(env.DB, 'order.notify', ref, null, { whatsappCloud: r[0], callmebot: r[1], email: r[2], capiLead: c });
  })();
  if (waitUntil) waitUntil(after); else await after;

  return json({
    ok: true, ref, total: o.total, deliveryFee: o.delivery_fee, paymentMode: o.payment_mode,
    businessWhatsapp: cfg.businessWhatsapp,
  });
}
