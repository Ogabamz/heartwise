// Heartwise homepage: order form, dashboard hand-off, Meta pixel and WhatsApp link.
// PRICE, OTHER_FEE and WHATSAPP must match UNIT_PRICE, OTHER_DELIVERY_FEE and BUSINESS_WHATSAPP
// in the Cloudflare settings (wrangler.toml), and the wording in index.html.
(function () {
  const PRICE = 150000, OTHER_FEE = 5000, WHATSAPP = '2349063483741';
  const STATES = { 'Abuja': 'FCT', 'Lagos': 'Lagos', 'Port Harcourt': 'Rivers', 'Warri': 'Delta' };
  const $ = (id) => document.getElementById(id);
  const naira = (v) => '₦' + v.toLocaleString('en-US');
  const form = $('orderForm'), destination = $('destination'), state = $('state');
  const feedback = $('deliveryFeedback'), error = $('formError'), button = $('orderButton');
  const label = button.innerHTML;
  const started = Date.now();

  // Where the buyer came from, for the dashboard and Meta
  const params = new URLSearchParams(location.search);
  const cookie = (n) => (document.cookie.match('(^|; )' + n + '=([^;]*)') || [])[2] || '';
  const source = params.get('utm_campaign') || params.get('utm_source') || (params.get('fbclid') ? 'meta' : '')
    || (params.get('ttclid') ? 'tiktok' : '') || document.referrer.split('/')[2] || 'direct';
  const fbc = () => cookie('_fbc') || (params.get('fbclid') ? `fb.1.${Date.now()}.${params.get('fbclid')}` : '');
  const track = (ev, data, opts) => { try { window.fbq && fbq('track', ev, data, opts); } catch (e) {} };

  function pixel(id) {
    if (!id) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', id); fbq('track', 'PageView');
    fbq('track', 'ViewContent', { content_name: 'Heart Health Combo', currency: 'NGN', value: PRICE });
  }
  fetch('/api/config').then((r) => r.ok ? r.json() : {}).then((c) => pixel(c.pixelId)).catch(() => {});

  destination.addEventListener('change', () => {
    const v = destination.value;
    if (v in STATES) feedback.innerHTML = `<strong>Free delivery · Payment on delivery</strong>For ${v}, delivery is free and payment is made on delivery after order confirmation.`;
    else if (v) feedback.innerHTML = `<strong>${naira(OTHER_FEE)} delivery · Payment before dispatch</strong>Your total is ${naira(PRICE + OTHER_FEE)}: ${naira(PRICE)} for the bundle and ${naira(OTHER_FEE)} for delivery. Payment is required before dispatch.`;
    else feedback.innerHTML = '<strong>Choose your delivery location</strong>Your delivery and payment terms will appear here.';
    // Fill in the state for the four main cities, without overwriting what the buyer typed
    if (!state.value || Object.values(STATES).includes(state.value)) state.value = STATES[v] || '';
  });

  let checkoutSent = false;
  form.addEventListener('focusin', () => {
    if (!checkoutSent) { checkoutSent = true; track('InitiateCheckout', { currency: 'NGN', value: PRICE }); }
  });

  function orderText(ref) {
    const d = new FormData(form), loc = d.get('destination'), free = loc in STATES;
    return [
      'Hello Heartwise, I would like to place an order for the Heart Health Combo.', '',
      ...(ref ? ['ORDER NUMBER: ' + ref] : []),
      'PRODUCT: Heart Health Combo',
      'PRICE: ' + naira(PRICE),
      'CUSTOMER NAME: ' + d.get('customerName'),
      'CUSTOMER PHONE: ' + d.get('customerPhone'),
      'DELIVERY LOCATION: ' + loc,
      'STATE: ' + d.get('state'),
      'DELIVERY ADDRESS: ' + d.get('address'),
      'RECIPIENT: ' + (d.get('recipient') || 'Not specified'), '',
      'DELIVERY / PAYMENT: ' + (free ? 'Free delivery; payment on delivery.' : `${naira(OTHER_FEE)} delivery fee; total ${naira(PRICE + OTHER_FEE)}; payment before dispatch.`), '',
      'Please confirm my order and the delivery arrangements.',
    ].join('\n');
  }
  function fail(text) { error.textContent = text; error.style.display = 'block'; }

  // Save the order to the dashboard first. If that fails, the order still goes to WhatsApp.
  async function save() {
    const d = new FormData(form), loc = d.get('destination'), who = d.get('recipient');
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 8000);
    try {
      const r = await fetch('/api/order', {
        method: 'POST', headers: { 'content-type': 'application/json' }, signal: stop.signal,
        body: JSON.stringify({
          name: d.get('customerName'), phone: d.get('customerPhone'), city: loc in STATES ? loc : 'Other',
          state: d.get('state'), address: d.get('address') + (who ? ` (receiver: ${who})` : ''), landmark: '', qty: 1,
          company: d.get('company'), t: started, source, fbp: cookie('_fbp'), fbc: fbc(),
        }),
      });
      const j = await r.json();
      if (j.errors) return { errors: Object.values(j.errors) };
      return r.ok ? { ref: j.ref, total: j.total } : {};
    } catch (e) { return {}; } finally { clearTimeout(timer); }
  }

  let saved = null; // the details already saved, so a second tap does not create a second order
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    error.style.display = 'none';
    const key = JSON.stringify([...new FormData(form)]);
    if (!saved || saved.key !== key) {
      button.disabled = true; button.textContent = 'Preparing your order…';
      const r = await save();
      button.disabled = false; button.innerHTML = label;
      if (r.errors) { fail(r.errors.join(' ')); return; }
      if (r.ref && r.ref !== 'HW-0000') {
        saved = { key, ref: r.ref };
        track('Lead', { currency: 'NGN', value: r.total }, { eventID: `${r.ref}-Lead` });
      }
    }
    const ref = saved && saved.key === key ? saved.ref : '';
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderText(ref))}`;
    // Stays on the page as a normal link in case the phone does not switch to WhatsApp by itself
    $('orderNumber').textContent = ref ? `Order ${ref} received. ` : '';
    $('orderLink').href = url;
    $('orderDone').hidden = false;
    location.href = url;
  });

  const copy = $('copyOrder');
  copy.addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    try { await navigator.clipboard.writeText(orderText(saved ? saved.ref : '')); copy.textContent = 'Copied. Paste it to 0906 348 3741 on WhatsApp'; }
    catch (e) { copy.textContent = 'Could not copy. Please message 0906 348 3741 on WhatsApp'; }
  });

  // Move the bottom bar away while the order form is on screen
  new IntersectionObserver((e) => $('stickyOrder').classList.toggle('away', e[0].isIntersecting)).observe(form);
})();
