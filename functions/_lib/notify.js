// Order alerts. Every channel is optional: set its secrets and it switches on.
// A failed channel never blocks the order. The order is already saved.
import { naira } from './config.js';

export function orderText(o, cfg) {
  const pay = o.payment_mode === 'POD' ? 'Pay on delivery (free delivery)' : `PAY FIRST by transfer (incl. ${naira(o.delivery_fee)} delivery)`;
  return [
    `🛒 NEW ORDER ${o.ref}`,
    `${o.name}`,
    `📞 +${o.phone}  wa.me/${o.phone}`,
    `📍 ${o.city}${o.state ? ', ' + o.state : ''}`,
    `${o.address}${o.landmark ? ' (near ' + o.landmark + ')' : ''}`,
    `📦 ${o.qty} x ${cfg.product}`,
    `💰 Total ${naira(o.total)}`,
    `💳 ${pay}`,
    cfg.siteUrl ? `Open: ${cfg.siteUrl}/admin/#${o.ref}` : '',
  ].filter(Boolean).join('\n');
}

// 1. WhatsApp via the official WhatsApp Cloud API (template message to the owner).
async function whatsappCloud(env, text) {
  if (!env.WA_TOKEN || !env.WA_PHONE_NUMBER_ID || !env.OWNER_WHATSAPP) return 'skipped';
  const body = {
    messaging_product: 'whatsapp',
    to: env.OWNER_WHATSAPP,
    type: 'template',
    template: {
      name: env.WA_TEMPLATE || 'new_order_alert',
      language: { code: env.WA_TEMPLATE_LANG || 'en' },
      components: [{ type: 'body', parameters: [{ type: 'text', text: text.replace(/\n/g, ' | ').slice(0, 1000) }] }],
    },
  };
  const r = await fetch(`https://graph.facebook.com/v21.0/${env.WA_PHONE_NUMBER_ID}/messages`, {
    method: 'POST',
    headers: { authorization: `Bearer ${env.WA_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  return r.ok ? 'sent' : `error ${r.status}`;
}

// 2. WhatsApp via CallMeBot (free personal alert to your own number; quick to set up).
async function whatsappCallMeBot(env, text) {
  if (!env.CALLMEBOT_PHONE || !env.CALLMEBOT_KEY) return 'skipped';
  const u = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(env.CALLMEBOT_PHONE)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(env.CALLMEBOT_KEY)}`;
  const r = await fetch(u);
  return r.ok ? 'sent' : `error ${r.status}`;
}

// 3. Email via Resend (free tier: 3,000 emails a month).
async function email(env, subject, text) {
  if (!env.RESEND_KEY || !env.OWNER_EMAIL) return 'skipped';
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: env.EMAIL_FROM || 'Heartwise Orders <onboarding@resend.dev>', to: [env.OWNER_EMAIL], subject, text }),
  });
  return r.ok ? 'sent' : `error ${r.status}`;
}

export async function notifyOrder(env, o, cfg) {
  const text = orderText(o, cfg);
  const results = await Promise.allSettled([
    whatsappCloud(env, text),
    whatsappCallMeBot(env, text),
    email(env, `New order ${o.ref} – ${naira(o.total)} – ${o.city}`, text),
  ]);
  return results.map((r) => (r.status === 'fulfilled' ? r.value : 'error'));
}
