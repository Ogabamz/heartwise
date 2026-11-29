// Public settings the sales page needs (price, delivery rule, WhatsApp, pixel).
import { config, FREE_CITIES } from '../_lib/config.js';
import { json } from '../_lib/util.js';

export async function onRequestGet({ env }) {
  const c = config(env);
  return json({
    brand: c.brand, product: c.product, unitPrice: c.unitPrice,
    otherDeliveryFee: c.otherDeliveryFee, freeCities: FREE_CITIES, maxQty: c.maxQty,
    businessWhatsapp: c.businessWhatsapp, pixelId: c.pixelId,
  }, 200, { 'cache-control': 'public, max-age=300' });
}
