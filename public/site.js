// Heartwise sales page: price maths, order submit, Meta pixel, WhatsApp hand-off.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const naira = (v) => '₦' + Number(v).toLocaleString('en-NG');
  let cfg = { unitPrice: 152000, otherDeliveryFee: 5000, freeCities: ['Lagos', 'Abuja', 'Port Harcourt', 'Warri'], maxQty: 6, businessWhatsapp: '', pixelId: '' };
  let qty = 1;
  const started = Date.now();

  const params = new URLSearchParams(location.search);
  const source = params.get('utm_campaign') || params.get('utm_source') || (params.get('fbclid') ? 'meta' : '') || document.referrer.split('/')[2] || 'direct';
  const cookie = (n) => (document.cookie.match('(^|; )' + n + '=([^;]*)') || [])[2] || '';
  const fbc = () => cookie('_fbc') || (params.get('fbclid') ? `fb.1.${Date.now()}.${params.get('fbclid')}` : '');

  function pixel(id) {
    if (!id) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', id); fbq('track', 'PageView');
    fbq('track', 'ViewContent', { content_name: 'Heartwise Daily Pack', currency: 'NGN', value: cfg.unitPrice });
  }
  const track = (ev, data, opts) => { try { window.fbq && fbq('track', ev, data, opts); } catch (e) {} };

  function waLink(text) { return cfg.businessWhatsapp ? `https://wa.me/${cfg.businessWhatsapp}?text=${encodeURIComponent(text)}` : '#'; }

  function render() {
    const f = $('#orderForm');
    const city = f.elements.city.value;
    const free = !city || cfg.freeCities.includes(city);
    const del = free ? 0 : cfg.otherDeliveryFee;
    f.elements.qtyOut.value = qty;
    $('[data-sub]').textContent = naira(cfg.unitPrice * qty);
    $('[data-del]').textContent = del ? naira(del) : 'Free';
    $('[data-total]').textContent = naira(cfg.unitPrice * qty + del);
    $('[data-paynote]').textContent = free
      ? 'You pay on delivery, by transfer, after you see your pack.'
      : 'Outside our four cities you pay by transfer before we dispatch. We send our account details on WhatsApp when we confirm your order.';
    $('.state-field').hidden = city !== 'Other';
  }

  async function loadConfig() {
    try { const r = await fetch('/api/config'); if (r.ok) cfg = { ...cfg, ...(await r.json()) }; } catch (e) {}
    $$('[data-price]').forEach((el) => (el.textContent = naira(cfg.unitPrice)));
    $$('[data-otherfee]').forEach((el) => (el.textContent = naira(cfg.otherDeliveryFee)));
    const chat = waLink('PACK – Hello Heartwise, I have a question about the Daily Pack.');
    $$('[data-wafoot]').forEach((a) => (a.href = chat));
    pixel(cfg.pixelId);
    render();
  }

  async function loadVoices() {
    try {
      const r = await fetch('/data/testimonials.json');
      if (!r.ok) return;
      const list = await r.json();
      if (!list.length) return;
      const box = $('[data-voices]');
      for (const v of list) {
        const el = document.createElement('figure');
        el.className = 'voice';
        let media = '';
        if (v.video) media = `<video src="${v.video}" controls preload="none" ${v.poster ? `poster="${v.poster}"` : ''}></video>`;
        else if (v.audio) media = `<audio src="${v.audio}" controls preload="none"></audio>`;
        else if (v.image) media = `<img src="${v.image}" alt="">`;
        el.innerHTML = `${media}<blockquote></blockquote><cite></cite>`;
        el.querySelector('blockquote').textContent = v.quote || '';
        el.querySelector('cite').textContent = [v.name, v.city].filter(Boolean).join(', ');
        box.appendChild(el);
      }
      $('#voices').hidden = false;
    } catch (e) {}
  }

  function bind() {
    const f = $('#orderForm');
    f.addEventListener('change', render);
    $$('[data-q]').forEach((b) => b.addEventListener('click', () => {
      qty = Math.min(Math.max(qty + Number(b.dataset.q), 1), cfg.maxQty); render();
    }));
    let checkoutSent = false;
    f.addEventListener('focusin', () => {
      if (!checkoutSent) { checkoutSent = true; track('InitiateCheckout', { currency: 'NGN', value: cfg.unitPrice }); }
    });

    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      $$('[data-err]').forEach((el) => (el.textContent = ''));
      $('[data-formmsg]').textContent = '';
      const btn = f.querySelector('[type=submit]');
      btn.disabled = true; btn.textContent = 'Placing your order…';
      const body = {
        name: f.elements.name.value, phone: f.elements.phone.value, city: f.elements.city.value, state: f.elements.state.value,
        address: f.elements.address.value, landmark: f.elements.landmark.value, qty, company: f.elements.company.value,
        t: started, source, fbp: cookie('_fbp'), fbc: fbc(),
      };
      try {
        const r = await fetch('/api/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
        const d = await r.json();
        if (!r.ok) {
          if (d.errors) for (const [k, m] of Object.entries(d.errors)) { const el = $(`[data-err="${k}"]`); if (el) el.textContent = m; }
          $('[data-formmsg]').textContent = d.errors ? 'Check the highlighted fields.' : 'The order did not go through. Try again, or chat with us on WhatsApp.';
          btn.disabled = false; btn.textContent = 'Place my order';
          return;
        }
        track('Lead', { currency: 'NGN', value: d.total }, { eventID: `${d.ref}-Lead` });
        showDone(d, body);
      } catch (err) {
        $('[data-formmsg]').textContent = 'No connection. Check your data and try again.';
        btn.disabled = false; btn.textContent = 'Place my order';
      }
    });
  }

  function showDone(d, b) {
    $('#orderForm').hidden = true;
    const done = $('#done');
    $('[data-ref]').textContent = d.ref;
    if (d.paymentMode === 'POD') {
      $('[data-donetext]').textContent = `Thank you, ${b.name.split(' ')[0]}. Your total is ${naira(d.total)}. You pay the rider by transfer when your pack arrives. Tap the button below so we can confirm your delivery day on WhatsApp.`;
    } else {
      $('[data-donetext]').textContent = `Thank you, ${b.name.split(' ')[0]}. Your total is ${naira(d.total)}, including ${naira(d.deliveryFee)} delivery. Tap the button below. We confirm your order on WhatsApp and send our account details there. We dispatch as soon as your payment arrives.`;
    }
    const msg = d.paymentMode === 'POD'
      ? `ORDER – Hello Heartwise, I just placed order ${d.ref} (${b.qty} pack) for delivery in ${b.city}. Please confirm my delivery day.`
      : `ORDER – Hello Heartwise, I just placed order ${d.ref} (${b.qty} pack) for delivery to ${b.state || b.city}. Please send me the account details for ${naira(d.total)}.`;
    $('[data-wa]').href = waLink(msg);
    if (!cfg.businessWhatsapp) $('[data-wa]').hidden = true;
    done.hidden = false;
    done.focus();
    done.scrollIntoView({ block: 'start' });
  }

  bind();
  loadConfig();
  loadVoices();
})();
