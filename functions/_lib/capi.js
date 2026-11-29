// Meta Conversions API. It tells Meta who really ordered and who really paid.
// Status ads then learn to show to people like your buyers, not to random users.
import { sha256 } from './util.js';

export async function sendEvent(env, eventName, o, value) {
  if (!env.META_PIXEL_ID || !env.META_CAPI_TOKEN) return 'skipped';
  const [first, ...rest] = String(o.name || '').trim().split(/\s+/);
  const user_data = {
    ph: [await sha256(o.phone)],
    fn: first ? [await sha256(first)] : undefined,
    ln: rest.length ? [await sha256(rest.join(' '))] : undefined,
    ct: o.city ? [await sha256(o.city.replace(/\s/g, ''))] : undefined,
    country: [await sha256('ng')],
    external_id: [await sha256(o.phone)],
    fbp: o.fbp || undefined,
    fbc: o.fbc || undefined,
    client_ip_address: o.client_ip || undefined,
    client_user_agent: o.user_agent || undefined,
  };
  const payload = {
    data: [{
      event_name: eventName,
      event_time: Math.floor(Date.now() / 1000),
      event_id: `${o.ref}-${eventName}`,   // matches the browser pixel event, so Meta counts it once
      action_source: 'website',
      event_source_url: env.SITE_URL || undefined,
      user_data,
      custom_data: { currency: 'NGN', value, content_name: 'Heartwise Daily Pack', num_items: o.qty },
    }],
    ...(env.META_TEST_CODE ? { test_event_code: env.META_TEST_CODE } : {}),
  };
  const r = await fetch(`https://graph.facebook.com/v21.0/${env.META_PIXEL_ID}/events?access_token=${env.META_CAPI_TOKEN}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return r.ok ? 'sent' : `error ${r.status}`;
}
