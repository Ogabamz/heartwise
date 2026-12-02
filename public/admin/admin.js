// Heartwise owner dashboard.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const naira = (v) => '₦' + Number(v || 0).toLocaleString('en-NG');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => new Date(Date.now() + 3600e3).toISOString().slice(0, 10);
  const first = (n) => String(n || '').split(' ')[0];
  const store = { get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
                  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  let pw = store.get('hw_pw') || '';
  let orders = [];
  let bank = '';

  function toast(t) { const el = $('[data-toast]'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (el.hidden = true), 2600); }

  async function api(path, opts = {}) {
    const r = await fetch('/api/admin/' + path, { ...opts, headers: { authorization: 'Bearer ' + pw, 'content-type': 'application/json', ...(opts.headers || {}) } });
    if (r.status === 401) { showLogin('Wrong password.'); throw new Error('auth'); }
    const ct = r.headers.get('content-type') || '';
    if (ct.includes('text/csv')) return r;
    const d = await r.json();
    if (!r.ok) { toast(d.error || 'Something failed'); throw new Error(d.error); }
    return d;
  }

  function showLogin(msg) { $('#app').hidden = true; $('#login').hidden = false; $('[data-loginmsg]').textContent = msg || ''; }
  $('#loginForm').addEventListener('submit', async (e) => {
    e.preventDefault(); pw = e.target.pw.value;
    try { await api('summary'); store.set('hw_pw', pw); start(); } catch (err) {}
  });

  // ---------- WhatsApp message templates ----------
  const SITE = (window.HW_REPLIES && HW_REPLIES.site) || location.origin;
  const wa = (phone, text) => `https://wa.me/${phone || ''}?text=${encodeURIComponent(text)}`;
  const msgs = {
    confirm: (o) => `Hello ${first(o.name)}, thank you for your Heartwise order ${o.ref}.\n\n${o.qty} x Heartwise Daily Pack\nTotal: ${naira(o.total)}\nAddress: ${o.address}${o.landmark ? ' (near ' + o.landmark + ')' : ''}\n\n` +
      (o.payment_mode === 'POD' ? 'Our rider will call you before arrival. When your pack arrives, check the seals, then pay by transfer. If a seal is broken or an item is wrong, do not pay.' : 'Please pay by transfer and send the proof here. We dispatch as soon as we see it.') +
      (bank ? `\n\nAccount details:\n${bank}\nAmount: ${naira(o.total)}\nNarration: ${o.ref}` : '') +
      `\n\nYour free Daily Routine and BP Log card: ${SITE}/guides/daily-routine-bp-log.pdf\nYour free Food Guide: ${SITE}/guides/heart-smart-food-guide.pdf`,
    onway: (o) => `Hello ${first(o.name)}, your Heartwise pack (${o.ref}) is on the way today.${o.rider ? ' Your rider is ' + o.rider + '.' : ''} Please keep your phone on.`,
    receipt: (o) => `RECEIPT – Heartwise\nOrder: ${o.ref}\nCustomer: ${o.name}\nItem: ${o.qty} x Heartwise Daily Pack – ${naira(o.unit_price * o.qty)}\nDelivery: ${o.delivery_fee ? naira(o.delivery_fee) : 'Free'}\nTotal paid: ${naira(o.total)}\nDate paid: ${(o.paid_at || today()).slice(0, 10)}\n\nThank you for choosing Heartwise.`,
    checkin: (o) => `Hello ${first(o.name)}, it is Heartwise. You have had your pack for about a week. Is the daily routine going well? Any question about it, ask me here. Remember to tick your card and write your BP readings.`,
    review: (o) => `Hello ${first(o.name)}, how are you finding your Heartwise Daily Pack? If you are happy with it, a short voice note or 20-second video about your experience would help other families trust us. Only share if you are comfortable. Thank you.`,
    rider: (o) => `DELIVERY ${o.ref}\n${o.name}\n+${o.phone}\n${o.address}${o.landmark ? '\nNear: ' + o.landmark : ''}\n${o.city}${o.state ? ', ' + o.state : ''}\n${o.qty} pack(s)\n` +
      (o.payment_mode === 'POD' ? `COLLECT ${naira(o.total)} by transfer on delivery` : 'ALREADY PAID – do not collect') +
      '\nLet the customer check the seals before paying. If a seal is broken or an item is wrong, bring the pack back.',
    reorder: (c) => `Hello ${first(c.name)}, your last Heartwise pack arrived about ${c.days_ago} days ago, so it may be running low. Reply YES and we deliver your next pack. Pay on delivery as before.`,
  };

  // ---------- Orders ----------
  async function loadOrders() {
    const f = $('[data-filter]').value;
    const q = $('[data-search]').value.trim();
    const rows = await api(`orders?status=${f === 'open' ? 'all' : f}&q=${encodeURIComponent(q)}`);
    orders = f === 'open' ? rows.filter((o) => ['new', 'confirmed', 'assigned'].includes(o.status)) : rows;
    renderOrders();
  }

  function renderOrders() {
    const box = $('[data-orders]');
    if (!orders.length) { box.innerHTML = '<div class="empty">No orders here yet. New orders appear here and on your WhatsApp.</div>'; return; }
    box.innerHTML = orders.map((o) => `
      <article class="card s-${o.status}" id="${esc(o.ref)}" data-ref="${esc(o.ref)}">
        <div class="head"><span class="ref">${esc(o.ref)}</span><span class="when">${esc(o.created_at.slice(5, 16))}</span></div>
        <h3>${esc(o.name)}</h3>
        <div><a href="tel:+${esc(o.phone)}">+${esc(o.phone)}</a> · ${esc(o.city)}${o.state ? ', ' + esc(o.state) : ''}</div>
        <div>${esc(o.address)}${o.landmark ? ' <small>(near ' + esc(o.landmark) + ')</small>' : ''}</div>
        <div class="row"><span class="amt">${naira(o.total)}</span><span class="tag ${o.payment_mode === 'PREPAY' ? 'prepay' : ''}">${o.payment_mode === 'POD' ? 'Pay on delivery' : 'Pay first'}</span>
          ${o.paid ? '<span class="tag paid">Paid</span>' : ''}<span class="tag">${o.qty} pack${o.qty > 1 ? 's' : ''}</span></div>
        <div class="row">
          <select data-f="status">${['new', 'confirmed', 'assigned', 'delivered', 'cancelled'].map((s) => `<option value="${s}" ${s === o.status ? 'selected' : ''}>${{ new: 'New', confirmed: 'Confirmed', assigned: 'With rider', delivered: 'Delivered', cancelled: 'Cancelled' }[s]}</option>`).join('')}</select>
          <input data-f="rider" placeholder="Rider name" value="${esc(o.rider || '')}">
        </div>
        <div class="row">
          <label><input type="checkbox" data-f="paid" ${o.paid ? 'checked' : ''}> Money received</label>
          <input data-f="notes" placeholder="Notes" value="${esc(o.notes || '')}">
        </div>
        <div class="actions">
          <a class="btn small" target="_blank" rel="noopener" href="${wa(o.phone, msgs.confirm(o))}">Confirm</a>
          <a class="btn small ghost" target="_blank" rel="noopener" href="${wa('', msgs.rider(o))}">Send to rider</a>
          <a class="btn small ghost" target="_blank" rel="noopener" href="${wa(o.phone, msgs.onway(o))}">On the way</a>
          ${o.paid ? `<a class="btn small ghost" target="_blank" rel="noopener" href="${wa(o.phone, msgs.receipt(o))}">Send receipt</a>` : ''}
          ${o.status === 'delivered' ? `<a class="btn small ghost" target="_blank" rel="noopener" href="${wa(o.phone, msgs.checkin(o))}">Day-7 check-in</a><a class="btn small ghost" target="_blank" rel="noopener" href="${wa(o.phone, msgs.review(o))}">Ask for testimonial</a>` : ''}
        </div>
      </article>`).join('');
  }

  $('[data-orders]').addEventListener('change', async (e) => {
    const f = e.target.dataset.f; if (!f) return;
    const card = e.target.closest('[data-ref]');
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    const updated = await api('order/' + card.dataset.ref, { method: 'PATCH', body: JSON.stringify({ [f]: val }) });
    const i = orders.findIndex((o) => o.ref === updated.ref); orders[i] = updated;
    renderOrders();
    toast(f === 'paid' && val ? 'Marked paid. Books updated. Send the receipt.' : 'Saved');
  });
  $('[data-filter]').addEventListener('change', loadOrders);
  $('[data-refresh]').addEventListener('click', loadOrders);
  let st; $('[data-search]').addEventListener('input', () => { clearTimeout(st); st = setTimeout(loadOrders, 350); });

  // ---------- Books ----------
  async function loadBooks() {
    const m = $('[data-month]').value;
    const s = await api('summary?month=' + m);
    const monthName = new Date(m + '-01').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    $('[data-books]').innerHTML = `
      <h2>Heartwise – profit and loss, ${esc(monthName)}</h2>
      <div class="kpis">
        <div class="kpi">Net profit<b>${naira(s.netProfit)}</b><div class="bar-track"><div class="bar-fill" style="width:${Math.min(Math.max(s.target.profitPct, 0), 100)}%"></div></div><small>${s.target.profitPct}% of ₦3,000,000</small></div>
        <div class="kpi">Packs sold<b>${s.packsSold}</b><div class="bar-track"><div class="bar-fill" style="width:${Math.min(s.target.packsPct, 100)}%"></div></div><small>${s.target.packsPct}% of 100 packs</small></div>
        <div class="kpi">Ad cost per pack sold<b>${s.costPerSale === null ? '–' : naira(s.costPerSale)}</b><small>Ad spend ${naira(s.adSpend)}</small></div>
        <div class="kpi">Orders this month<b>${s.ordersReceived}</b><small>${s.delivered} delivered, ${s.cancelled} cancelled, ${s.open} open</small></div>
        <div class="kpi">Repeat buyers<b>${s.repeatBuyers}</b><small>of ${s.buyersAllTime} buyers so far</small></div>
        <div class="kpi">Stock on hand<b>${s.stockOnHand}</b><small>packs</small></div>
      </div>
      <table>
        <tr><th>Item</th><th class="n">Amount</th></tr>
        <tr><td>Sales (${s.packsSold} packs, ${s.paidOrders} paid orders)</td><td class="n">${naira(s.sales)}</td></tr>
        <tr><td>Delivery fees received</td><td class="n">${naira(s.deliveryIncome)}</td></tr>
        <tr><td>Less: cost of packs sold</td><td class="n">(${naira(s.cogs)})</td></tr>
        <tr class="total"><td>Gross profit</td><td class="n">${naira(s.grossProfit)}</td></tr>
        ${s.expenses.map((e) => `<tr><td>Less: ${esc(e.category)}</td><td class="n">(${naira(e.amount)})</td></tr>`).join('')}
        <tr class="total"><td>Net profit</td><td class="n">${naira(s.netProfit)}</td></tr>
      </table>
      <p><small>Sales count when the money is received. Cost per pack: ${naira(s.unitCost)}. Produced automatically on ${today()}.</small></p>`;
  }
  $('[data-month]').addEventListener('change', loadBooks);
  $('[data-print]').addEventListener('click', () => window.print());
  $$('[data-export]').forEach((b) => b.addEventListener('click', async () => {
    const r = await api(`export/${b.dataset.export}?month=${$('[data-month]').value}`);
    const blob = await r.blob();
    const name = (r.headers.get('content-disposition') || '').match(/filename="(.+)"/)?.[1] || b.dataset.export;
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
    a.click(); URL.revokeObjectURL(a.href);
  }));

  // ---------- Expenses ----------
  async function loadExpenses() {
    const rows = await api('expenses?month=' + $('[data-month]').value);
    $('[data-explist]').innerHTML = rows.length ? rows.map((e) => `<div class="list-item"><div><b>${naira(e.amount)}</b> ${esc(e.category)}<br><small>${esc(e.date)} ${esc(e.note || '')} ${esc(e.order_ref || '')}</small></div>
      <button class="btn small warn" data-delexp="${e.id}">Remove</button></div>`).join('') : '<div class="empty">No expenses this month. Add ad spend here each week.</div>';
  }
  $('[data-expform]').addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target;
    await api('expenses', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(f))) });
    f.amount.value = ''; f.note.value = ''; f.order_ref.value = ''; toast('Expense saved'); loadExpenses();
  });
  $('[data-explist]').addEventListener('click', async (e) => {
    const id = e.target.dataset.delexp; if (!id) return;
    await api('expenses/' + id, { method: 'DELETE' }); toast('Removed. You can undo it in Log.'); loadExpenses();
  });

  // ---------- Stock ----------
  async function loadStock() {
    const [rows, s] = await Promise.all([api('stock'), api('summary')]);
    $('[data-stockonhand]').textContent = `${s.stockOnHand} packs on hand`;
    $('[data-stocklist]').innerHTML = rows.map((r) => `<div class="list-item"><div><b>${r.packs > 0 ? '+' : ''}${r.packs} packs</b> ${r.unit_cost ? 'at ' + naira(r.unit_cost) : ''}<br><small>${esc(r.date)} ${esc(r.note || '')}</small></div></div>`).join('');
  }
  $('[data-stockform]').addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target;
    await api('stock', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(f))) });
    f.packs.value = ''; f.unit_cost.value = ''; f.note.value = ''; toast('Stock recorded'); loadStock();
  });

  // ---------- Reorders ----------
  async function loadReorders() {
    const rows = await api('reorders');
    $('[data-reorders]').innerHTML = rows.length ? rows.map((c) => `<article class="card"><h3>${esc(c.name)}</h3>
      <div>+${esc(c.phone)} · ${esc(c.city)}</div><div>${c.orders} order${c.orders > 1 ? 's' : ''}. Last pack ${c.days_ago} days ago.</div>
      <div class="actions"><a class="btn small" target="_blank" rel="noopener" href="${wa(c.phone, msgs.reorder(c))}">Send reminder</a></div></article>`).join('')
      : '<div class="empty">Nobody is due yet. Customers appear here 25 days after delivery.</div>';
  }

  // ---------- Log ----------
  async function loadLog() {
    const rows = await api('audit');
    $('[data-log]').innerHTML = rows.map((a) => `<div class="list-item"><div><b>${esc(a.action)}</b> ${esc(a.ref || '')}<br>
      <small>${esc(a.at)} ${a.before ? 'from ' + esc(a.before) : ''} ${a.after ? 'to ' + esc(a.after) : ''}</small></div>
      ${a.before && ['order.update', 'expense.delete'].includes(a.action) ? `<button class="btn small ghost" data-undo="${a.id}">Undo</button>` : ''}</div>`).join('');
  }
  $('[data-log]').addEventListener('click', async (e) => {
    const id = e.target.dataset.undo; if (!id) return;
    await api('revert/' + id, { method: 'POST' }); toast('Change undone'); loadLog();
  });

  // ---------- Tabs ----------
  // ---------- Replies (copy into WhatsApp) ----------
  function loadReplies() {
    const R = window.HW_REPLIES; if (!R) return;
    const items = [{ key: 'greeting', when: 'Set once as the WhatsApp Business greeting message', text: R.greeting },
      { key: 'away', when: 'Set once as the away message', text: R.away }, ...R.quick];
    $('[data-replies]').innerHTML = items.map((r, n) => `<article class="card"><h3>/${esc(r.key)}</h3><p class="muted">${esc(r.when)}</p>
      <pre class="reply">${esc(r.text)}</pre><div class="actions"><button class="btn small" data-copy="${n}">Copy</button></div></article>`).join('');
    $('[data-replies]').onclick = (e) => { const n = e.target.dataset.copy; if (n == null) return;
      navigator.clipboard.writeText(items[n].text).then(() => toast('Copied. Paste it in WhatsApp.')); };
  }

  const loaders = { orders: loadOrders, books: loadBooks, expenses: loadExpenses, stock: loadStock, reorders: loadReorders, replies: loadReplies, log: loadLog };
  $$('[data-tab]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-tab]').forEach((x) => x.classList.toggle('on', x === b));
    $$('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== b.dataset.tab));
    loaders[b.dataset.tab]();
  }));

  function start() {
    $('#login').hidden = true; $('#app').hidden = false;
    api('settings').then((d) => { bank = d.bankDetails || ''; renderOrders(); }).catch(() => {});
    $('[data-month]').value = today().slice(0, 7);
    $$('input[type=date]').forEach((i) => (i.value = today()));
    loadOrders().then(() => { if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView(); });
    setInterval(() => { if (!$('[data-panel=orders]').hidden) loadOrders(); }, 60000);
  }

  if (pw) api('summary').then(start).catch(() => {}); else showLogin();
})();
