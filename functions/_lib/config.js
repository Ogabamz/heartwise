// Business settings. Change values in wrangler.toml [vars] or the Cloudflare dashboard,
// not here, so updates need no code change.

export const FREE_CITIES = ['Lagos', 'Abuja', 'Port Harcourt', 'Warri'];

export function config(env) {
  const n = (v, d) => (v === undefined || v === '' ? d : Number(v));
  return {
    brand: env.BRAND_NAME || 'Heartwise',
    product: env.PRODUCT_NAME || 'Heartwise Daily Pack',
    unitPrice: n(env.UNIT_PRICE, 136000),
    unitCost: n(env.UNIT_COST, 106000),          // price minus ~₦30,000 profit
    otherDeliveryFee: n(env.OTHER_DELIVERY_FEE, 5000),
    maxQty: n(env.MAX_QTY, 6),
    businessWhatsapp: env.BUSINESS_WHATSAPP || '', // 234XXXXXXXXXX
    pixelId: env.META_PIXEL_ID || '',
    siteUrl: env.SITE_URL || '',
  };
}

export function quote(cfg, city, qty) {
  const free = FREE_CITIES.includes(city);
  const deliveryFee = free ? 0 : cfg.otherDeliveryFee;
  return {
    free,
    deliveryFee,
    paymentMode: free ? 'POD' : 'PREPAY',
    subtotal: cfg.unitPrice * qty,
    total: cfg.unitPrice * qty + deliveryFee,
  };
}

export const naira = (v) => '₦' + Number(v).toLocaleString('en-NG');
