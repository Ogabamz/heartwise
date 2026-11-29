var w={"/admin/admin.css":{t:"text/css",b:!1,d:`:root { --ink:#14231C; --aloe:#2F6B4F; --aloe-deep:#1E4A36; --mist:#EEF3EF; --gold:#B9832A; --rule:#CFDCD3; --err:#A3261F; }
[hidden] { display: none !important; }
.row label { display: flex; gap: .4rem; align-items: center; font-weight: 700; }
* { box-sizing: border-box; }
body { margin: 0; font: 16px/1.5 'Atkinson Hyperlegible', 'Segoe UI', sans-serif; color: var(--ink); background: var(--mist); }
h1, h2, h3 { font-family: 'Bricolage Grotesque', sans-serif; margin: 0 0 .4em; }
:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
.btn { background: var(--aloe); color: #fff; border: 0; border-radius: 999px; padding: .6rem 1.1rem; font: 700 .95rem inherit; font-family: inherit; cursor: pointer; text-decoration: none; display: inline-block; }
.btn.ghost { background: #fff; color: var(--aloe-deep); border: 1.5px solid var(--rule); }
.btn.warn { background: #fff; color: var(--err); border: 1.5px solid #E7C3C0; }
.btn.small { padding: .35rem .8rem; font-size: .85rem; }
input, select, textarea { font: inherit; padding: .55rem .7rem; border: 1.5px solid var(--rule); border-radius: 10px; background: #fff; color: var(--ink); }

.login { min-height: 100vh; display: grid; place-items: center; padding: 1rem; }
.login form { background: #fff; padding: 2rem; border-radius: 20px; display: grid; gap: 1rem; width: min(360px, 100%); }
.login label { display: grid; gap: .3rem; font-weight: 700; }
.msg { color: var(--err); margin: 0; }

.top { position: sticky; top: 0; z-index: 5; background: var(--ink); color: #fff; padding: .7rem 1rem; display: flex; flex-wrap: wrap; gap: .6rem 1.2rem; align-items: center; }
.top nav { display: flex; gap: .3rem; overflow-x: auto; }
.top nav button { background: none; border: 0; color: #C9D6CE; font: 700 .95rem inherit; font-family: inherit; padding: .4rem .7rem; border-radius: 999px; cursor: pointer; white-space: nowrap; }
.top nav button.on { background: var(--aloe); color: #fff; }
main { max-width: 1100px; margin: 0 auto; padding: 1rem; }
.toolbar, .inline-form { display: flex; flex-wrap: wrap; gap: .6rem; margin-bottom: 1rem; align-items: center; }
.toolbar input[type=search] { flex: 1; min-width: 180px; }

.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1rem; }
.card { background: #fff; border-radius: 16px; padding: 1rem 1.1rem; border-left: 5px solid var(--rule); }
.card.s-new { border-left-color: var(--gold); }
.card.s-confirmed { border-left-color: #6B8FB3; }
.card.s-assigned { border-left-color: var(--aloe); }
.card.s-delivered { border-left-color: var(--aloe-deep); }
.card.s-cancelled { border-left-color: var(--err); opacity: .7; }
.card .head { display: flex; justify-content: space-between; gap: .5rem; align-items: baseline; }
.card .ref { font-weight: 700; }
.card .when { color: #5B6B62; font-size: .85rem; }
.card .amt { font: 700 1.3rem 'Bricolage Grotesque', sans-serif; }
.tag { display: inline-block; font-size: .8rem; font-weight: 700; padding: .1rem .5rem; border-radius: 999px; background: var(--mist); }
.tag.prepay { background: #FBEBD0; }
.tag.paid { background: #D6EADD; }
.row { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .7rem; align-items: center; }
.row select, .row input { flex: 1; min-width: 120px; }
.actions { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: .7rem; }
.empty { background: #fff; border-radius: 16px; padding: 2rem; text-align: center; }

.books { background: #fff; border-radius: 16px; padding: 1.4rem; }
.kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 1rem; margin-bottom: 1.4rem; }
.kpi { background: var(--mist); border-radius: 12px; padding: .9rem; }
.kpi b { display: block; font: 700 1.5rem 'Bricolage Grotesque', sans-serif; }
.bar-track { height: 10px; background: var(--rule); border-radius: 99px; overflow: hidden; margin-top: .4rem; }
.bar-fill { height: 100%; background: var(--aloe); }
table { width: 100%; border-collapse: collapse; }
td, th { padding: .45rem .3rem; border-bottom: 1px solid var(--rule); text-align: left; }
td.n, th.n { text-align: right; font-variant-numeric: tabular-nums; }
tr.total td { font-weight: 700; border-top: 2px solid var(--ink); }
.big { font: 700 1.4rem 'Bricolage Grotesque', sans-serif; }
.list-item { background: #fff; border-radius: 12px; padding: .7rem 1rem; margin-bottom: .5rem; display: flex; justify-content: space-between; gap: 1rem; align-items: center; }
.list-item small { color: #5B6B62; }
.toast { position: fixed; bottom: 1rem; left: 50%; transform: translateX(-50%); background: var(--ink); color: #fff; padding: .7rem 1.2rem; border-radius: 999px; z-index: 20; }

@media print {
  .top, .toolbar, .toast { display: none !important; }
  body { background: #fff; }
  .books { padding: 0; }
}
`},"/admin/admin.js":{t:"text/javascript",b:!1,d:`// Heartwise owner dashboard.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const naira = (v) => '\u20A6' + Number(v || 0).toLocaleString('en-NG');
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
  const wa = (phone, text) => \`https://wa.me/\${phone || ''}?text=\${encodeURIComponent(text)}\`;
  const msgs = {
    confirm: (o) => \`Hello \${first(o.name)}, thank you for your Heartwise order \${o.ref}.\\n\\n\${o.qty} x Heartwise Daily Pack\\nTotal: \${naira(o.total)}\\nAddress: \${o.address}\${o.landmark ? ' (near ' + o.landmark + ')' : ''}\\n\\n\` +
      (o.payment_mode === 'POD' ? 'Our rider will call you before arrival. When your pack arrives, check the seals, then pay by transfer.' : 'Please pay by transfer and send the proof here. We dispatch as soon as we see it.') +
      (bank ? \`\\n\\nAccount details:\\n\${bank}\\nAmount: \${naira(o.total)}\\nNarration: \${o.ref}\` : ''),
    onway: (o) => \`Hello \${first(o.name)}, your Heartwise pack (\${o.ref}) is on the way today.\${o.rider ? ' Your rider is ' + o.rider + '.' : ''} Please keep your phone on.\`,
    receipt: (o) => \`RECEIPT \u2013 Heartwise\\nOrder: \${o.ref}\\nCustomer: \${o.name}\\nItem: \${o.qty} x Heartwise Daily Pack \u2013 \${naira(o.unit_price * o.qty)}\\nDelivery: \${o.delivery_fee ? naira(o.delivery_fee) : 'Free'}\\nTotal paid: \${naira(o.total)}\\nDate paid: \${(o.paid_at || today()).slice(0, 10)}\\n\\nThank you for choosing Heartwise.\`,
    review: (o) => \`Hello \${first(o.name)}, how are you finding your Heartwise Daily Pack? If you are happy with it, a short voice note or 20-second video about your experience would help other families trust us. Only share if you are comfortable. Thank you.\`,
    rider: (o) => \`DELIVERY \${o.ref}\\n\${o.name}\\n+\${o.phone}\\n\${o.address}\${o.landmark ? '\\nNear: ' + o.landmark : ''}\\n\${o.city}\${o.state ? ', ' + o.state : ''}\\n\${o.qty} pack(s)\\n\` +
      (o.payment_mode === 'POD' ? \`COLLECT \${naira(o.total)} by transfer on delivery\` : 'ALREADY PAID \u2013 do not collect'),
    reorder: (c) => \`Hello \${first(c.name)}, your last Heartwise pack arrived about \${c.days_ago} days ago, so it may be running low. Reply YES and we deliver your next pack. Pay on delivery as before.\`,
  };

  // ---------- Orders ----------
  async function loadOrders() {
    const f = $('[data-filter]').value;
    const q = $('[data-search]').value.trim();
    const rows = await api(\`orders?status=\${f === 'open' ? 'all' : f}&q=\${encodeURIComponent(q)}\`);
    orders = f === 'open' ? rows.filter((o) => ['new', 'confirmed', 'assigned'].includes(o.status)) : rows;
    renderOrders();
  }

  function renderOrders() {
    const box = $('[data-orders]');
    if (!orders.length) { box.innerHTML = '<div class="empty">No orders here yet. New orders appear here and on your WhatsApp.</div>'; return; }
    box.innerHTML = orders.map((o) => \`
      <article class="card s-\${o.status}" id="\${esc(o.ref)}" data-ref="\${esc(o.ref)}">
        <div class="head"><span class="ref">\${esc(o.ref)}</span><span class="when">\${esc(o.created_at.slice(5, 16))}</span></div>
        <h3>\${esc(o.name)}</h3>
        <div><a href="tel:+\${esc(o.phone)}">+\${esc(o.phone)}</a> \xB7 \${esc(o.city)}\${o.state ? ', ' + esc(o.state) : ''}</div>
        <div>\${esc(o.address)}\${o.landmark ? ' <small>(near ' + esc(o.landmark) + ')</small>' : ''}</div>
        <div class="row"><span class="amt">\${naira(o.total)}</span><span class="tag \${o.payment_mode === 'PREPAY' ? 'prepay' : ''}">\${o.payment_mode === 'POD' ? 'Pay on delivery' : 'Pay first'}</span>
          \${o.paid ? '<span class="tag paid">Paid</span>' : ''}<span class="tag">\${o.qty} pack\${o.qty > 1 ? 's' : ''}</span></div>
        <div class="row">
          <select data-f="status">\${['new', 'confirmed', 'assigned', 'delivered', 'cancelled'].map((s) => \`<option value="\${s}" \${s === o.status ? 'selected' : ''}>\${{ new: 'New', confirmed: 'Confirmed', assigned: 'With rider', delivered: 'Delivered', cancelled: 'Cancelled' }[s]}</option>\`).join('')}</select>
          <input data-f="rider" placeholder="Rider name" value="\${esc(o.rider || '')}">
        </div>
        <div class="row">
          <label><input type="checkbox" data-f="paid" \${o.paid ? 'checked' : ''}> Money received</label>
          <input data-f="notes" placeholder="Notes" value="\${esc(o.notes || '')}">
        </div>
        <div class="actions">
          <a class="btn small" target="_blank" rel="noopener" href="\${wa(o.phone, msgs.confirm(o))}">Confirm</a>
          <a class="btn small ghost" target="_blank" rel="noopener" href="\${wa('', msgs.rider(o))}">Send to rider</a>
          <a class="btn small ghost" target="_blank" rel="noopener" href="\${wa(o.phone, msgs.onway(o))}">On the way</a>
          \${o.paid ? \`<a class="btn small ghost" target="_blank" rel="noopener" href="\${wa(o.phone, msgs.receipt(o))}">Send receipt</a>\` : ''}
          \${o.status === 'delivered' ? \`<a class="btn small ghost" target="_blank" rel="noopener" href="\${wa(o.phone, msgs.review(o))}">Ask for testimonial</a>\` : ''}
        </div>
      </article>\`).join('');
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
    $('[data-books]').innerHTML = \`
      <h2>Heartwise \u2013 profit and loss, \${esc(monthName)}</h2>
      <div class="kpis">
        <div class="kpi">Net profit<b>\${naira(s.netProfit)}</b><div class="bar-track"><div class="bar-fill" style="width:\${Math.min(Math.max(s.target.profitPct, 0), 100)}%"></div></div><small>\${s.target.profitPct}% of \u20A63,000,000</small></div>
        <div class="kpi">Packs sold<b>\${s.packsSold}</b><div class="bar-track"><div class="bar-fill" style="width:\${Math.min(s.target.packsPct, 100)}%"></div></div><small>\${s.target.packsPct}% of 100 packs</small></div>
        <div class="kpi">Ad cost per pack sold<b>\${s.costPerSale === null ? '\u2013' : naira(s.costPerSale)}</b><small>Ad spend \${naira(s.adSpend)}</small></div>
        <div class="kpi">Orders this month<b>\${s.ordersReceived}</b><small>\${s.delivered} delivered, \${s.cancelled} cancelled, \${s.open} open</small></div>
        <div class="kpi">Repeat buyers<b>\${s.repeatBuyers}</b><small>of \${s.buyersAllTime} buyers so far</small></div>
        <div class="kpi">Stock on hand<b>\${s.stockOnHand}</b><small>packs</small></div>
      </div>
      <table>
        <tr><th>Item</th><th class="n">Amount</th></tr>
        <tr><td>Sales (\${s.packsSold} packs, \${s.paidOrders} paid orders)</td><td class="n">\${naira(s.sales)}</td></tr>
        <tr><td>Delivery fees received</td><td class="n">\${naira(s.deliveryIncome)}</td></tr>
        <tr><td>Less: cost of packs sold</td><td class="n">(\${naira(s.cogs)})</td></tr>
        <tr class="total"><td>Gross profit</td><td class="n">\${naira(s.grossProfit)}</td></tr>
        \${s.expenses.map((e) => \`<tr><td>Less: \${esc(e.category)}</td><td class="n">(\${naira(e.amount)})</td></tr>\`).join('')}
        <tr class="total"><td>Net profit</td><td class="n">\${naira(s.netProfit)}</td></tr>
      </table>
      <p><small>Sales count when the money is received. Cost per pack: \${naira(s.unitCost)}. Produced automatically on \${today()}.</small></p>\`;
  }
  $('[data-month]').addEventListener('change', loadBooks);
  $('[data-print]').addEventListener('click', () => window.print());
  $$('[data-export]').forEach((b) => b.addEventListener('click', async () => {
    const r = await api(\`export/\${b.dataset.export}?month=\${$('[data-month]').value}\`);
    const blob = await r.blob();
    const name = (r.headers.get('content-disposition') || '').match(/filename="(.+)"/)?.[1] || b.dataset.export;
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
    a.click(); URL.revokeObjectURL(a.href);
  }));

  // ---------- Expenses ----------
  async function loadExpenses() {
    const rows = await api('expenses?month=' + $('[data-month]').value);
    $('[data-explist]').innerHTML = rows.length ? rows.map((e) => \`<div class="list-item"><div><b>\${naira(e.amount)}</b> \${esc(e.category)}<br><small>\${esc(e.date)} \${esc(e.note || '')} \${esc(e.order_ref || '')}</small></div>
      <button class="btn small warn" data-delexp="\${e.id}">Remove</button></div>\`).join('') : '<div class="empty">No expenses this month. Add ad spend here each week.</div>';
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
    $('[data-stockonhand]').textContent = \`\${s.stockOnHand} packs on hand\`;
    $('[data-stocklist]').innerHTML = rows.map((r) => \`<div class="list-item"><div><b>\${r.packs > 0 ? '+' : ''}\${r.packs} packs</b> \${r.unit_cost ? 'at ' + naira(r.unit_cost) : ''}<br><small>\${esc(r.date)} \${esc(r.note || '')}</small></div></div>\`).join('');
  }
  $('[data-stockform]').addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target;
    await api('stock', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(f))) });
    f.packs.value = ''; f.unit_cost.value = ''; f.note.value = ''; toast('Stock recorded'); loadStock();
  });

  // ---------- Reorders ----------
  async function loadReorders() {
    const rows = await api('reorders');
    $('[data-reorders]').innerHTML = rows.length ? rows.map((c) => \`<article class="card"><h3>\${esc(c.name)}</h3>
      <div>+\${esc(c.phone)} \xB7 \${esc(c.city)}</div><div>\${c.orders} order\${c.orders > 1 ? 's' : ''}. Last pack \${c.days_ago} days ago.</div>
      <div class="actions"><a class="btn small" target="_blank" rel="noopener" href="\${wa(c.phone, msgs.reorder(c))}">Send reminder</a></div></article>\`).join('')
      : '<div class="empty">Nobody is due yet. Customers appear here 25 days after delivery.</div>';
  }

  // ---------- Log ----------
  async function loadLog() {
    const rows = await api('audit');
    $('[data-log]').innerHTML = rows.map((a) => \`<div class="list-item"><div><b>\${esc(a.action)}</b> \${esc(a.ref || '')}<br>
      <small>\${esc(a.at)} \${a.before ? 'from ' + esc(a.before) : ''} \${a.after ? 'to ' + esc(a.after) : ''}</small></div>
      \${a.before && ['order.update', 'expense.delete'].includes(a.action) ? \`<button class="btn small ghost" data-undo="\${a.id}">Undo</button>\` : ''}</div>\`).join('');
  }
  $('[data-log]').addEventListener('click', async (e) => {
    const id = e.target.dataset.undo; if (!id) return;
    await api('revert/' + id, { method: 'POST' }); toast('Change undone'); loadLog();
  });

  // ---------- Tabs ----------
  const loaders = { orders: loadOrders, books: loadBooks, expenses: loadExpenses, stock: loadStock, reorders: loadReorders, log: loadLog };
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
`},"/admin/icon.svg":{t:"image/svg+xml",b:!1,d:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="22" fill="#1E4A36"/><path d="M12 52h20l7-16 11 30 9-22 6 8h19" fill="none" stroke="#F3D9A6" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
`},"/admin/index.html":{t:"text/html; charset=utf-8",b:!1,d:`<!doctype html>
<html lang="en-NG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Heartwise \u2013 owner dashboard</title>
<meta name="theme-color" content="#14231C">
<link rel="manifest" href="/admin/manifest.webmanifest">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Bricolage+Grotesque:opsz,wght@12..96,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/admin/admin.css">
</head>
<body>
<div id="login" class="login">
  <form id="loginForm">
    <h1>Heartwise</h1>
    <label>Owner password <input type="password" name="pw" autocomplete="current-password" required></label>
    <button class="btn">Open dashboard</button>
    <p class="msg" data-loginmsg></p>
  </form>
</div>

<div id="app" hidden>
  <header class="top">
    <strong>Heartwise</strong>
    <nav role="tablist">
      <button data-tab="orders" class="on">Orders</button>
      <button data-tab="books">Books</button>
      <button data-tab="expenses">Expenses</button>
      <button data-tab="stock">Stock</button>
      <button data-tab="reorders">Reorders</button>
      <button data-tab="log">Log</button>
    </nav>
  </header>

  <main>
    <section data-panel="orders">
      <div class="toolbar">
        <select data-filter>
          <option value="open">Open orders</option><option value="new">New</option><option value="confirmed">Confirmed</option>
          <option value="assigned">With rider</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option><option value="all">All</option>
        </select>
        <input type="search" data-search placeholder="Search name, phone or HW-number">
        <button class="btn ghost" data-refresh>Refresh</button>
      </div>
      <div data-orders class="cards"></div>
    </section>

    <section data-panel="books" hidden>
      <div class="toolbar">
        <input type="month" data-month>
        <button class="btn ghost" data-print>Print or save as PDF</button>
        <button class="btn ghost" data-export="ledger.csv">Ledger CSV</button>
        <button class="btn ghost" data-export="orders.csv">All orders CSV</button>
        <button class="btn ghost" data-export="meta-audience.csv">Buyers list for Meta</button>
      </div>
      <div data-books class="books"></div>
    </section>

    <section data-panel="expenses" hidden>
      <form data-expform class="inline-form">
        <input type="date" name="date" required>
        <select name="category">
          <option>Ads</option><option>Rider</option><option>Tools</option><option>Packaging</option><option>Data/Airtime</option><option>Bank charges</option><option>Other</option>
        </select>
        <input type="number" name="amount" placeholder="Amount \u20A6" min="1" required>
        <input name="note" placeholder="Note (eg Meta ads week 1)">
        <input name="order_ref" placeholder="HW-number (optional)">
        <button class="btn">Add expense</button>
      </form>
      <div data-explist></div>
    </section>

    <section data-panel="stock" hidden>
      <form data-stockform class="inline-form">
        <input type="date" name="date" required>
        <input type="number" name="packs" placeholder="Packs (+ in, \u2212 out)" required>
        <input type="number" name="unit_cost" placeholder="Cost per pack \u20A6">
        <input name="note" placeholder="Note (eg bought from upline)">
        <button class="btn">Record stock</button>
      </form>
      <p data-stockonhand class="big"></p>
      <div data-stocklist></div>
    </section>

    <section data-panel="reorders" hidden>
      <p>Customers whose last pack arrived 25 or more days ago and who have no open order. Tap to send a reminder.</p>
      <div data-reorders class="cards"></div>
    </section>

    <section data-panel="log" hidden>
      <p>Every change is logged with its old value. Tap Undo to put the old value back.</p>
      <div data-log></div>
    </section>
  </main>
</div>
<div class="toast" data-toast role="status" hidden></div>
<script src="/admin/admin.js" defer><\/script>
</body>
</html>
`},"/admin/manifest.webmanifest":{t:"application/manifest+json",b:!1,d:`{
  "name": "Heartwise Dashboard",
  "short_name": "Heartwise",
  "start_url": "/admin/",
  "display": "standalone",
  "background_color": "#EEF3EF",
  "theme_color": "#14231C",
  "icons": [{ "src": "/admin/icon.svg", "sizes": "any", "type": "image/svg+xml" }]
}
`},"/assets/arctic.jpg":{t:"image/jpeg",b:!0,d:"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++++++++++++++++++++++++++++yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy++++++++++++++++++++++++++++++++++++++zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8Azzz3773/AP8A/wD/AP8A/wD/AP8A/wD/AP8A88888888888888+uBTCgzQwo88888888888888/PPPPPPPPPPPPPP7b4qIDRQHPPPPPPPPPPPPPPMEEEEEEEEEEEEEHLrr4KBxRUEEEEEEEEEEEEEEH/AP8A/wD/AP8A/wD/AP8A/wD/APzyMuagAoy//wD/AP8A/wD/AP8A/wD/AP8A/wD/ADzzzzzzzzzzzzz03h446hzPzzzzzzzzzzzzzzzzzzzzzzzzzzzx2GbI74qxiXrzzzzzzzzzzzzzzzzzzzzzzzzzzxYr4oLJKy2XXzzzzzzzzzzzzzz3333333333333IRo54Dx7O4pz3333333333330EEEEEEEEEEEEBFT71n4j4L6qAEEEEEEEEEEEEEEEEEEEEEEEEEEAxJEqCaab74gEEEEEEEEEEEEH3333333333332Dwz21FTT3apz33333333333333333333333332B8BeOITFHZxT3333333333333/8A/wD/AP8A/wD/AP8A/wD/AOPHA8G4DcS8pT//AP8A/wD/AP8A/wD/AP8A/wD3333333333330qg6l+vYEA6Pz3333333333330EEEEEEEEEEEEE90lEHXkspRYAEEEEEEEEEEEEE0000000000003hXqMuBZFtqcU00000000000033333333333333xSjGN1lBUuZ/3333333333330000000000000wzfh46uoQVYAc00000000000033333333333330i7CmdjG+iUd33333333333333HHHHHHHHHHHHGq1xEVdHKLN1nHHHHHHHHHHHHEAAAAAAAAAAAABepSeBhO2H9mAAAAAAAAAAAAAAAAAAAAAAAAAATnmu7gDzTXvyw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"},"/assets/garlic.jpg":{t:"image/jpeg",b:!0,d:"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pPNg+Ye4rFo0Gt4tDV6FeA4T2P5inmXb5IY636btzfUItvnuao3V8yhw4AyRvoT3QHmWeZdsP5lnkl6A5+o7rlzKjE4BK8Mx8GBYeO5TDZDTAiW7ubP54vQPmdQKlXyNzY0GimJqvZWei+YM0h8XMAGwwrQsFKO+jDYCGkJtHTGca273N9+bYoxl0W7SrWdR4gKht0YYRF4UWK8TfZCB4YZj226MZg+uorgnPRVg7mVI+ZUU3DbQJMIeGMJVsDzLIUggp7JZCZLgXkqaiD8DN6pj0Z6saONRhhxLTPvAQ5i7nrBh0FiDnh0sUOci5Fl8IpnAt7zKIVa3iWoI26ds8QW0S9VEsLx0DGo8a8tJz990UHqOdDKspiNTlUMr5cG7FEbEolb1hj5ZR8mVKgpH9pcfZDk9y/M30XpIswgRLgd02xek2StD7S0F41nFDAbTu7QAKFw0MSLzYnwYePQs3SezA+YOU8a59zlz6zBM8dFSta0dHR0ZzK1Yz0bbuYsqWfpHxEJd9a9bHStRMsf+QYZDubKwSk/SM3MPieIxvq/cq8kPLRcuXLlxZTzEeY+IT+7Kbqf1P6eSeEYeuz0SoGodzY445vglnFnxLmH+5Yir4vyT/QT3T75U5EUkp/8AMt7ys3f7lXeY57fM2owjYjjjh3Nhh0GGH8uAMk0Bhh3NiaDLoP5j/gg0gd2qV/wj/wDlSu9VKlSpUqVKlSpUqVKlf9lv/9oADAMBAAIAAwAAABAIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII4444444444444444444444444444444444444777777777777777777777777777777777777777LLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLL77777777777777777777777777777777777777PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMM8888888888888888888888888888888888888//AP8A/wD/AP8A/wD/AP8A/wD/APzz7/3/AN//APv/AP8A/wD/AP8A/wD/AP8A/wD/APPPPPPPPPPPPPP7cm2OKPlvvCPPPPPPPPPPPPPPzzzzzzzzzzzzzy4e2SK/VK+lzzzzzzzzzzzzzzBBBBBBBBBBBBBOYWO6vfpT6ZBBBBBBBBBBBBBB/wD/AP8A/wD/AP8A/wD/AP8A/HkiaqdDdDCL/wD/AP8A/wD/AP8A/wD/AP8A/wD/ADzzzzzzzzzzzzyopAoJ2FPJzzzzzzzzzzzzzzzzzzzzzzzzzzzyxrTShjI81BHzzzzzzzzzzzzzzzzzzzzzzzzzzwcAwjRiyqKl7Xzzzzzzzzzzzzz333333333332hyDyzTSBDatE33333333333330EEEEEEEEEEEFFRzjhBgxK9eWQEEEEEEEEEEEEEEEEEEEEEEEEEWLzq/TxT5eeLQEEEEEEEEEEEEH333333333332lgQ2UMDDMMMKz3333333333333333333333333nMODchcQX+05D3333333333333/8A/wD/AP8A/wD/AP8A/wD3oOkFLt4H/uL0t/8A/wD/AP8A/wD/AP8A/wD/APfffffffffffbg9ixxquAVAPdHffffffffffffQQQQQQQQQQQQUZvix/wCPRtwO6UEEEEEEEEEEEEE0000000000003AcudO9dCNf3Y0000000000003333333333332g8talDYc7iXy73333333333330000000000001ma/PKdhT37Me00000000000003333333333333jaNwfhIn6ZK8LX333333333333HHHHHHHHHHHHQ85naSSPjZ7f1HHHHHHHHHHHHEAAAAAAAAAAABXH6yyQTYIBv3QAAAAAAAAAAAAAAAAAAAAAAAABjiuoTyppRhSV0gAAAAAAAAAAADzzzzzzzzzzzwB00n13FVUk3GVzzzzzzzzzzzzwwwwwwwwwwwwwwwkV1HHFU0EywwwwwwwwwwwwwzzzzzzzzzzzzzzzzyzzzyzzzzzzzzzzzzzzzzzwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/xAAkEQADAAICAgIBBQAAAAAAAAAAAREhMRBAIDBBUFFgYXBxgP/aAAgBAwEBPxD/AElO6t+iE7pb9FJ3S39MXpY8vuXskIQhCEIQhCEJ5qUeSEIQhCEIQhCEJ7kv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"},"/assets/gel.jpg":{t:"image/jpeg",b:!0,d:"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"},"/assets/pack.jpg":{t:"image/jpeg",b:!0,d:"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pzklLhlG5+nW52/64D/UYdZ+0F2HvHo56WMj5T9o9SQ22Itv+7H9k25476GCbu+q4/OT0nmvvOyBK932h1mPg/Gf9iel+E9L8J6X4zw/jloOonuwiDWQeIAoh8tfgYiSpUrmpUripUCB8bxGVKlSpXFcBDgcCCJKlSualQIPgp8tYORZYf4wAEEHFIr4BWH+AAIIJONlhh+MAQckEPl6Rh/ngABJFSokYf44AEHwSyw/GAIJJID5jUqV/IACpUqV8FSpX8QAqVKlSpUr+EAqVK+cVKlSpUr+epUqVK/kqVKlf/lVf//aAAwDAQACAAMAAAAQCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A38/+8/8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wAIIIIIIIIIIIIILcuY6kQIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIMMMMMMMMMMMMMPsnfp8ssMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMf/nNqq6sMMMMMMMMMMMMMMMMMMMMMMMMMMMMM88888888888898e39r4W88888888888888888888888888888//AP8A/wD/AP8A/wD/AP8A/wD/APfDZGPh/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP7oR9b/AA//AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/ADzzzzzzzzzzzzz/ALmfv8s88888888888888888888888888888/wD/AP8A/wD/AP8A/wD/AP8A/wDvdl/1tcf/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP4UbEZKXtv/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wDwwwwwwwwwwwwwP0O+FHGLoQwwwwwwwwwwwwwwwwwwwwwwwwwwwwQQQQQQQQQQQZ+pybprZLCSwQQQQQQQQQQQQQQQQQQQQQQQQQQTTTTTTTTTTTSmvWz/APHZo8g4000000000000000000000000003/AP8A/wD/AP8A/wD/AP8A1ZwQsdoUZfgKf/8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wA8888888888p9lQs47ZGqJL988888888888888888888888888999999999994CK6X7DEAf/8APffffffffffffffffffffffffffTjjjjjjjjjjpMZsYdx/l6n/TjjjjjjjjjjjjjjjjjjjjjjjjjjvPPPPPPPPPPKqpgYLKnUIZ9fPPPPPPPPPPPPPPPPPPPPPPPPPPPffffffffffWMiW7WDqAjgH/ffPPPPfffPffffffffffffffffffffffffffffFUt2vzJ1pLkonu25mulJq3rnIXffffffffffffcccccccccccdPQA8Vi7A/Ie0qhknYXmF2vhuEJccccccccccccQQQQQQQQQQQQiLS14QGpHKUQhvu50WiHupvhBHwQQQQQQQQQQQQQQQQQQQQQQUsqR5VGIBWAz1tHrqa7hSVmElEAgQQQQQQQQQQQQQQQQQQQQQQV5hnW8ZHlJMFitEFHhIvKLnqtsUaAQQQQQQQQQQfffffffffffYqtUNtO1kmNXZONABDu2fkrhoMay/fffffffffffffffffffffUTEVseX6TiemsNHCLu7+tDcvDgtuvfffffffffffffffffffffdasH6sUi6IhMAP/JKI007OqAHD1n/PffffffffffffffffffffTDLerJzcuN8skTv7QZyR5rLH/Bsevfffffffffff/wD/AP8A/wD/AP8A/wD/AMiiXfQI5MJMYJ6gIyoRb+7Rq3tnG/8A/wD/AP8A/wD/AP8A/wD33333333332pAlEJQhcfns27BYZi7Lxfp08nVyr33333333333HHHHHHHHHHFw4mIGwm/5MJjvl8zZI5hIEOF3S6jHHHHHHHHHHEEEEEEEEEEEGSLT9kq20PlGaP44YcVp3OYOdHHGEEEEEEEEEEEEEEEEEEEEEEGhsDMuoPxv5j/AJUkX1CCas5U/dF72BBBBBBBBBBB99999999999qZQynyYM/sJ0BCgHQEg7BMYPfoCV99999999999999999999999j1rSyiwlGSmkLhDJ879+cMRVIvr19999999999xxxxxxxxxxht1lgpO/xhtFIErjdd9dA47rvjiuFZxxxxxxxxxx99999999999hlhd5ft1r9h99J5dJVRRhJ9Nx5JZ99999999999999999999999dt5hBBRVdttdphBBld9dphBRl99999999999999999999999999999999999999999999999999999999999999988888888888888888888888888888888888888888888888888BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO88888888888888888888888888888888888888888888888888++++++++++++++++++++++++++++++++++++++++++++++++++OOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO888888888888888888888888888888888888888888888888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eXlbHkyfVnjHsOh4vLE/+YWZJMtrroXSrzwhinTHS/6in4n8c2MyY1yJfVWnIpJY2eBTGF7Ylo274QiFjW8+B9CgRTUEr4Fq9Is8xLyIubPAjFxVgl9z1vwPbTyV4QqIJLosWFV9ULWPhqiXpDNtw91Tcr2hlvs4noBRJIVP9Aluqnoaf9Ea1q+g0lwR94+OBn9hHwOL0ivsYdwYuWN7Y37Y21TtMQOdidrYm5sTfZZxDBgrx/GtkCHIidNHJNUmqbKJht+GRu7JKsWFN6HYN9SitofKFvAgmI3XRCJrlBZa3hFFveCo3w9QxRS+k6OJUqCQIkjzmNi6fTEsiwE+EvYkrVdidWGUpYN1mw2PRTIaVJMtwxN4GREctiiKTdwvHZoWCWIY4wxRt34tlChJNiXsYkkluikq4/N9jY/jGMORptLWwasl8vrEkRJeB4jSgjHUH2Giv9UIk+xFC2XYjoKEBCxKhpWGTJolob2X+LeinF4KqoWmcfZifWGu6xy88bENj9f6IX1kQv8A4DK6+2xDi/SYo6vSdi34RhVfXEkaMPtaKCqcsDYzK9or8iI7tuDRIaecCbpNLMq+jMUXOXkMP8TSvP3o2H0tDFw04pLyw27HvBdgwa6T6VE1/RhCGlJIYX+NSlKUpSlKUpSlKUpSlG/hzOYmWOyOGw2Gw0yMooojEwmGDhNCfCQTAgwVjYbFfJBBJjEKxBSYMAz4mGGIT4JhnwI6J8NUJlKUpSlKUpSlKUpSlKX/AB0KHiLN4N+DwHhH4j8T1G/RXRXR6i8BeAvA8B4DXgl8Tx0ULcHhPAeEfiPxL6K6L6E3QvE8B4jxmLR6HiPEeI8A/Efj8fUXgLxPAasGdYJ8E+BBfxjQ0VPCU4H4D8B+I/Efiep6nqLxPUXiLxF4C8DwnhF8zXg8I/AfiPxPU9T1PURXiLwPAeAXieo8NCOjwHhH4nqT0Jej1F4ngPCS4IfAl/HQaGGX4jToadDQkkkkkkSCTok9RBBIg0MMtehp0NCSSSSSBJ0T0L5DDDXoadDQkkkkjoSdC8RBBL+ShCEJ8IIII+EIQhP/AChCE+EEEEEIRE/8IQhCCCCCEIif+o1KUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUv8A+XtKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUv8A7I0pSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpS/8AsjSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlKUpSlL/76/wD/2Q=="},"/data/testimonials.json":{t:"application/json",b:!1,d:`[]
`},"/index.html":{t:"text/html; charset=utf-8",b:!1,d:`<!doctype html>
<html lang="en-NG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Heartwise Daily Pack \u2013 heart and circulation support, pay on delivery</title>
<meta name="description" content="Aloe Vera Gel, Garlic-Thyme and Arctic Sea in one pack. Free delivery and pay on delivery in Lagos, Abuja, Port Harcourt and Warri.">
<meta property="og:title" content="Heartwise Daily Pack">
<meta property="og:description" content="Daily heart and circulation support. Pay when it arrives.">
<meta property="og:image" content="/assets/pack.jpg">
<meta name="theme-color" content="#14231C">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
</head>
<body>

<header class="bar">
  <a class="logo" href="#top" aria-label="Heartwise home">
    <svg viewBox="0 0 40 24" aria-hidden="true"><path d="M1 13h9l3-7 5 14 4-10 3 3h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    Heartwise
  </a>
  <a class="btn btn-small" href="#order">Order now</a>
</header>

<main id="top">
  <section class="hero">
    <div class="hero-copy">
      <h1>Look after the heart that looks after your family.</h1>
      <p class="lede">The Heartwise Daily Pack brings three trusted supplements together for daily heart and circulation support. We deliver to your door. You pay when it arrives.</p>
      <div class="price-line">
        <span class="price" data-price>\u20A6136,000</span>
        <span class="price-note">per pack, with free delivery in Lagos, Abuja, Port Harcourt and Warri</span>
      </div>
      <div class="hero-actions">
        <a class="btn" href="#order">Order and pay on delivery</a>
        <a class="link" href="#pack">See what is inside</a>
      </div>
    </div>
    <figure class="hero-photo">
      <img src="/assets/pack.jpg" alt="The Heartwise Daily Pack: Aloe Vera Gel, Garlic-Thyme and Arctic Sea" onerror="this.closest('figure').classList.add('no-img')">
      <figcaption>Aloe Vera Gel, Garlic-Thyme and Arctic Sea</figcaption>
    </figure>
    <svg class="pulse" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 40 H420 L445 40 L460 12 L478 70 L496 22 L510 40 H1200" />
    </svg>
  </section>

  <section class="assure" aria-label="Why buyers trust us">
    <div><strong>Pay when it arrives</strong><span>In Lagos, Abuja, Port Harcourt and Warri you pay the rider by transfer after you see your pack.</span></div>
    <div><strong>Sealed, genuine products</strong><span>Every item comes factory-sealed, with its batch number and expiry date printed on it.</span></div>
    <div><strong>Certified aloe</strong><span>The aloe gel carries the International Aloe Science Council seal for aloe content and purity.</span></div>
    <div><strong>A receipt every time</strong><span>You get a written receipt on WhatsApp for every payment you make.</span></div>
  </section>

  <section id="pack" class="pack">
    <h2>Three products. One daily routine.</h2>
    <div class="items">
      <article class="item">
        <figure><img src="/assets/gel.jpg" alt="Aloe Vera Gel bottle" onerror="this.closest('figure').classList.add('no-img')"><figcaption>Aloe Vera Gel</figcaption></figure>
        <h3>Aloe Vera Gel</h3>
        <p>Inner-leaf aloe vera gel. Sugar-free, with no added preservatives. It supports digestion and nutrient uptake, which is the base of the daily routine.</p>
      </article>
      <article class="item">
        <figure><img src="/assets/garlic.jpg" alt="Garlic-Thyme softgels" onerror="this.closest('figure').classList.add('no-img')"><figcaption>Garlic-Thyme</figcaption></figure>
        <h3>Garlic-Thyme</h3>
        <p>Garlic and thyme in odourless softgels. Garlic has a long history of use for heart and circulation support.</p>
      </article>
      <article class="item">
        <figure><img src="/assets/arctic.jpg" alt="Arctic Sea omega-3 softgels" onerror="this.closest('figure').classList.add('no-img')"><figcaption>Arctic Sea</figcaption></figure>
        <h3>Arctic Sea</h3>
        <p>Omega-3 fatty acids EPA and DHA from fish and calamari oil. Omega-3s support normal heart function.</p>
      </article>
    </div>
    <p class="small">Take each product as its label directs.</p>
  </section>

  <section class="steps">
    <h2>How your order works</h2>
    <ol>
      <li><strong>You order here.</strong> It takes one minute. No account. No payment yet in our four cities.</li>
      <li><strong>We confirm on WhatsApp.</strong> You get your order number and delivery day.</li>
      <li><strong>A rider brings your pack.</strong> Check the seals.</li>
      <li><strong>You pay by transfer.</strong> Then you get your receipt on WhatsApp.</li>
    </ol>
    <p class="small">Outside our four cities: delivery costs <span data-otherfee>\u20A65,000</span>. You pay by transfer before we dispatch.</p>
  </section>

  <section class="voices" id="voices" hidden>
    <h2>From our customers</h2>
    <div class="voice-list" data-voices></div>
  </section>

  <section class="faq">
    <h2>Questions buyers ask</h2>
    <details><summary>Is this the original product?</summary><p>Yes. Every product reaches you factory-sealed, with the maker's batch number and expiry date on the label. Check the seals before you pay.</p></details>
    <details><summary>Why is it \u20A6136,000?</summary><p>The pack holds three full-size products. You pay for all three in one price, delivery included in our four cities.</p></details>
    <details><summary>How fast is delivery?</summary><p>In Lagos, Abuja, Port Harcourt and Warri we usually deliver in 1 to 3 days. Other states take 2 to 5 days after payment.</p></details>
    <details><summary>Can I order for my parents?</summary><p>Yes. Put their name, phone and address in the form. We call them before the rider leaves. You can pay, or they can pay on delivery.</p></details>
    <details><summary>I take blood pressure or blood-thinning medicine. Can I use this?</summary><p>Talk to your doctor first. Garlic and omega-3 can interact with some medicines. Also ask a doctor first if you are pregnant or nursing. These are food supplements. They do not replace your medicine.</p></details>
  </section>

  <section id="order" class="order">
    <div class="order-head">
      <h2>Order your pack</h2>
      <p>Fill this in once. We confirm on WhatsApp.</p>
    </div>

    <form id="orderForm" novalidate>
      <label>Full name
        <input name="name" autocomplete="name" required>
        <span class="err" data-err="name"></span>
      </label>
      <label>Phone number (WhatsApp if possible)
        <input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="0803 123 4567" required>
        <span class="err" data-err="phone"></span>
      </label>
      <label>City
        <select name="city" required>
          <option value="">Choose your city</option>
          <option>Lagos</option><option>Abuja</option><option>Port Harcourt</option><option>Warri</option>
          <option value="Other">Another city or state</option>
        </select>
        <span class="err" data-err="city"></span>
      </label>
      <label class="state-field" hidden>State
        <input name="state" autocomplete="address-level1">
        <span class="err" data-err="state"></span>
      </label>
      <label class="wide">Delivery address
        <textarea name="address" rows="2" autocomplete="street-address" placeholder="House number, street, area" required></textarea>
        <span class="err" data-err="address"></span>
      </label>
      <label class="wide">Nearest landmark (optional)
        <input name="landmark" placeholder="eg opposite First Bank, Wuse 2">
      </label>
      <div class="qty-row">
        <span>Number of packs</span>
        <div class="qty">
          <button type="button" data-q="-1" aria-label="One fewer pack">\u2212</button>
          <output name="qtyOut">1</output>
          <button type="button" data-q="1" aria-label="One more pack">+</button>
        </div>
      </div>
      <input type="text" name="company" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">

      <div class="total" aria-live="polite">
        <div class="total-row"><span>Packs</span><span data-sub>\u20A6136,000</span></div>
        <div class="total-row"><span>Delivery</span><span data-del>Free</span></div>
        <div class="total-row grand"><span>Total</span><span data-total>\u20A6136,000</span></div>
        <p class="pay-note" data-paynote>You pay on delivery, by transfer, after you see your pack.</p>
      </div>

      <button class="btn btn-block" type="submit">Place my order</button>
      <p class="form-msg" data-formmsg role="alert"></p>
    </form>

    <div class="done" id="done" hidden tabindex="-1">
      <h3>Order <span data-ref></span> received</h3>
      <p data-donetext></p>
            <a class="btn btn-block" data-wa href="#" target="_blank" rel="noopener">Confirm my order on WhatsApp</a>
    </div>
  </section>
</main>

<footer class="foot">
  <p><strong>Heartwise</strong></p>
  <p>These products are food supplements. They are not medicines and do not diagnose, treat or cure any disease. If you take medicine or have a health condition, talk to your doctor before use.</p>
  <p><a data-wafoot href="#" target="_blank" rel="noopener">Chat with us on WhatsApp</a></p>
</footer>

<script src="/site.js" defer><\/script>
</body>
</html>
`},"/site.js":{t:"text/javascript",b:!1,d:`// Heartwise sales page: price maths, order submit, Meta pixel, WhatsApp hand-off.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const naira = (v) => '\u20A6' + Number(v).toLocaleString('en-NG');
  let cfg = { unitPrice: 136000, otherDeliveryFee: 5000, freeCities: ['Lagos', 'Abuja', 'Port Harcourt', 'Warri'], maxQty: 6, businessWhatsapp: '', pixelId: '' };
  let qty = 1;
  const started = Date.now();

  const params = new URLSearchParams(location.search);
  const source = params.get('utm_campaign') || params.get('utm_source') || (params.get('fbclid') ? 'meta' : '') || document.referrer.split('/')[2] || 'direct';
  const cookie = (n) => (document.cookie.match('(^|; )' + n + '=([^;]*)') || [])[2] || '';
  const fbc = () => cookie('_fbc') || (params.get('fbclid') ? \`fb.1.\${Date.now()}.\${params.get('fbclid')}\` : '');

  function pixel(id) {
    if (!id) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', id); fbq('track', 'PageView');
    fbq('track', 'ViewContent', { content_name: 'Heartwise Daily Pack', currency: 'NGN', value: cfg.unitPrice });
  }
  const track = (ev, data, opts) => { try { window.fbq && fbq('track', ev, data, opts); } catch (e) {} };

  function waLink(text) { return cfg.businessWhatsapp ? \`https://wa.me/\${cfg.businessWhatsapp}?text=\${encodeURIComponent(text)}\` : '#'; }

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
    const chat = waLink('Hello Heartwise, I have a question about the Daily Pack.');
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
        if (v.video) media = \`<video src="\${v.video}" controls preload="none" \${v.poster ? \`poster="\${v.poster}"\` : ''}></video>\`;
        else if (v.audio) media = \`<audio src="\${v.audio}" controls preload="none"></audio>\`;
        else if (v.image) media = \`<img src="\${v.image}" alt="">\`;
        el.innerHTML = \`\${media}<blockquote></blockquote><cite></cite>\`;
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
      btn.disabled = true; btn.textContent = 'Placing your order\u2026';
      const body = {
        name: f.elements.name.value, phone: f.elements.phone.value, city: f.elements.city.value, state: f.elements.state.value,
        address: f.elements.address.value, landmark: f.elements.landmark.value, qty, company: f.elements.company.value,
        t: started, source, fbp: cookie('_fbp'), fbc: fbc(),
      };
      try {
        const r = await fetch('/api/order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
        const d = await r.json();
        if (!r.ok) {
          if (d.errors) for (const [k, m] of Object.entries(d.errors)) { const el = $(\`[data-err="\${k}"]\`); if (el) el.textContent = m; }
          $('[data-formmsg]').textContent = d.errors ? 'Check the highlighted fields.' : 'The order did not go through. Try again, or chat with us on WhatsApp.';
          btn.disabled = false; btn.textContent = 'Place my order';
          return;
        }
        track('Lead', { currency: 'NGN', value: d.total }, { eventID: \`\${d.ref}-Lead\` });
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
      $('[data-donetext]').textContent = \`Thank you, \${b.name.split(' ')[0]}. Your total is \${naira(d.total)}. You pay the rider by transfer when your pack arrives. Tap the button below so we can confirm your delivery day on WhatsApp.\`;
    } else {
      $('[data-donetext]').textContent = \`Thank you, \${b.name.split(' ')[0]}. Your total is \${naira(d.total)}, including \${naira(d.deliveryFee)} delivery. Tap the button below. We confirm your order on WhatsApp and send our account details there. We dispatch as soon as your payment arrives.\`;
    }
    const msg = d.paymentMode === 'POD'
      ? \`Hello Heartwise, I just placed order \${d.ref} (\${b.qty} pack) for delivery in \${b.city}. Please confirm my delivery day.\`
      : \`Hello Heartwise, I just placed order \${d.ref} (\${b.qty} pack) for delivery to \${b.state || b.city}. Please send me the account details for \${naira(d.total)}.\`;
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
`},"/styles.css":{t:"text/css",b:!1,d:`/* Heartwise \u2013 aloe green, palm gold, legible type for readers over 40 */
[hidden] { display: none !important; }
:root {
  --ink: #14231C;
  --aloe: #2F6B4F;
  --aloe-deep: #1E4A36;
  --mist: #EEF3EF;
  --gold: #B9832A;
  --rule: #CFDCD3;
  --white: #FFFFFF;
  --err: #A3261F;
  --display: 'Bricolage Grotesque', 'Segoe UI', sans-serif;
  --body: 'Atkinson Hyperlegible', 'Segoe UI', sans-serif;
  --wrap: 1120px;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font: 18px/1.6 var(--body); color: var(--ink); background: var(--white); -webkit-font-smoothing: antialiased; }
img { max-width: 100%; display: block; }
a { color: var(--aloe-deep); }
:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }
h1, h2, h3 { font-family: var(--display); line-height: 1.08; margin: 0 0 .5em; letter-spacing: -.01em; }
h1 { font-size: clamp(2.4rem, 5.6vw, 4.4rem); font-weight: 800; max-width: 13ch; }
h2 { font-size: clamp(1.8rem, 3.4vw, 2.6rem); font-weight: 700; }
h3 { font-size: 1.3rem; font-weight: 700; }
.small { font-size: .9rem; color: #46584E; }

/* Bar */
.bar { position: sticky; top: 0; z-index: 10; display: flex; justify-content: space-between; align-items: center;
  padding: .7rem max(1.2rem, calc((100% - var(--wrap)) / 2)); background: rgba(255,255,255,.94); backdrop-filter: blur(8px); border-bottom: 1px solid var(--rule); }
.logo { display: flex; align-items: center; gap: .5rem; font: 700 1.35rem var(--display); color: var(--ink); text-decoration: none; }
.logo svg { width: 38px; color: var(--aloe); }

/* Buttons */
.btn { display: inline-block; background: var(--aloe); color: var(--white); font: 700 1.05rem var(--body); padding: .95rem 1.6rem;
  border-radius: 999px; border: 0; text-decoration: none; cursor: pointer; transition: background .15s; }
.btn:hover { background: var(--aloe-deep); }
.btn-small { padding: .55rem 1.1rem; font-size: .95rem; }
.btn-block { display: block; width: 100%; text-align: center; }
.btn[disabled] { opacity: .6; cursor: wait; }
.link { font-weight: 700; }

/* Hero */
.hero { position: relative; display: grid; grid-template-columns: 1.1fr .9fr; gap: 3rem; align-items: center;
  max-width: var(--wrap); margin: 0 auto; padding: 4rem 1.2rem 5.5rem; }
.lede { font-size: 1.2rem; max-width: 34ch; margin: 0 0 1.6rem; }
.price-line { display: flex; flex-wrap: wrap; align-items: baseline; gap: .4rem 1rem; margin-bottom: 1.6rem; }
.price { font: 800 2.4rem var(--display); color: var(--aloe-deep); }
.price-note { font-size: .95rem; color: #46584E; max-width: 30ch; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 1.2rem; align-items: center; }
.hero-photo { margin: 0; }
.hero-photo img { width: 100%; aspect-ratio: 4/5; object-fit: cover; border-radius: 28px 28px 28px 4px; }
.hero-photo figcaption { display: none; }
.pulse { position: absolute; left: 0; right: 0; bottom: 1.2rem; width: 100%; height: 60px; }
.pulse path { fill: none; stroke: var(--gold); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round;
  stroke-dasharray: 1400; stroke-dashoffset: 1400; animation: draw 2.4s .3s ease-out forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .pulse path { animation: none; stroke-dashoffset: 0; } html { scroll-behavior: auto; } }

/* Image fallback: a calm tinted panel with the product name until real photos are added */
figure.no-img { background: var(--mist); border-radius: 20px; display: grid; place-items: center; min-height: 220px; }
figure.no-img img { display: none; }
figure.no-img figcaption { display: block; font: 700 1.2rem var(--display); color: var(--aloe); padding: 2rem; text-align: center; }
.hero-photo.no-img { aspect-ratio: 4/5; border-radius: 28px 28px 28px 4px; }

/* Assurance band */
.assure { background: var(--aloe-deep); color: var(--white); display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem;
  padding: 2.6rem max(1.2rem, calc((100% - var(--wrap)) / 2)); }
.assure strong { display: block; font: 700 1.15rem var(--display); margin-bottom: .3rem; color: #F3D9A6; }
.assure span { font-size: .95rem; opacity: .92; }

/* Sections */
.pack, .steps, .voices, .faq, .order { max-width: var(--wrap); margin: 0 auto; padding: 5rem 1.2rem 0; }
.items { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.4rem; margin: 2rem 0 1rem; }
.item figure { margin: 0 0 1rem; }
.item img { width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 20px; }
.item figcaption { display: none; }
.item p { margin: 0; }

.steps ol { list-style: none; counter-reset: s; padding: 0; margin: 2rem 0 1rem; display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.6rem; }
.steps li { counter-increment: s; border-top: 3px solid var(--aloe); padding-top: 1rem; }
.steps li::before { content: counter(s); display: block; font: 800 2.2rem var(--display); color: var(--gold); line-height: 1; margin-bottom: .5rem; }
.steps li strong { display: block; }

.voice-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.6rem; margin-top: 2rem; }
.voice { background: var(--mist); border-radius: 20px; padding: 1.4rem; }
.voice video, .voice audio, .voice img { width: 100%; border-radius: 12px; margin-bottom: .8rem; }
.voice cite { font-style: normal; font-weight: 700; display: block; margin-top: .6rem; }

.faq details { border-bottom: 1px solid var(--rule); padding: 1.1rem 0; max-width: 760px; }
.faq summary { font-weight: 700; cursor: pointer; font-size: 1.1rem; }
.faq details p { margin: .7rem 0 0; max-width: 66ch; }

/* Order */
.order { padding-bottom: 5rem; }
.order-head p { margin-top: 0; }
#orderForm, .done { background: var(--mist); border-radius: 28px; padding: 2rem; max-width: 760px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem 1.4rem; }
.done { display: block; }
.done[hidden] { display: none; }
label { display: flex; flex-direction: column; gap: .35rem; font-weight: 700; font-size: .95rem; }
label.wide, .qty-row, .total, .btn-block, .form-msg { grid-column: 1 / -1; }
input, select, textarea { font: 400 1.05rem var(--body); color: var(--ink); padding: .8rem .9rem; border: 1.5px solid var(--rule);
  border-radius: 12px; background: var(--white); width: 100%; }
input:focus, select:focus, textarea:focus { border-color: var(--aloe); outline: none; box-shadow: 0 0 0 3px rgba(47,107,79,.2); }
.err { color: var(--err); font-weight: 400; font-size: .88rem; min-height: 0; }
.hp { position: absolute; left: -9999px; }
.qty-row { display: flex; justify-content: space-between; align-items: center; font-weight: 700; }
.qty { display: flex; align-items: center; background: var(--white); border: 1.5px solid var(--rule); border-radius: 999px; }
.qty button { width: 46px; height: 46px; border: 0; background: none; font-size: 1.4rem; cursor: pointer; color: var(--aloe-deep); border-radius: 999px; }
.qty output { min-width: 2ch; text-align: center; font-weight: 700; font-size: 1.15rem; }
.total { background: var(--white); border-radius: 16px; padding: 1rem 1.2rem; }
.total-row { display: flex; justify-content: space-between; padding: .2rem 0; }
.total-row.grand { border-top: 1px solid var(--rule); margin-top: .4rem; padding-top: .6rem; font: 800 1.35rem var(--display); }
.pay-note { margin: .6rem 0 0; font-size: .92rem; color: var(--aloe-deep); }
.form-msg { color: var(--err); margin: 0; }
.bank { background: var(--white); border-radius: 16px; padding: 1rem 1.2rem; margin: 1rem 0; }
.bank dl { display: grid; grid-template-columns: auto 1fr; gap: .2rem 1rem; margin: 0; }
.bank dt { color: #46584E; } .bank dd { margin: 0; font-weight: 700; }

.foot { background: var(--ink); color: #C9D6CE; padding: 2.4rem max(1.2rem, calc((100% - var(--wrap)) / 2)); font-size: .9rem; }
.foot a { color: #F3D9A6; }
.foot p { max-width: 80ch; }

@media (max-width: 860px) {
  .hero { grid-template-columns: 1fr; padding-top: 2rem; gap: 2rem; }
  .hero-photo { order: -1; }
  .assure { grid-template-columns: 1fr 1fr; }
  .items { grid-template-columns: 1fr; }
  .steps ol { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 540px) {
  body { font-size: 17px; }
  .assure, .steps ol { grid-template-columns: 1fr; }
  #orderForm { grid-template-columns: 1fr; padding: 1.3rem; }
}
`}};var U=["Lagos","Abuja","Port Harcourt","Warri"];function h(A){let e=(t,n)=>t===void 0||t===""?n:Number(t);return{brand:A.BRAND_NAME||"Heartwise",product:A.PRODUCT_NAME||"Heartwise Daily Pack",unitPrice:e(A.UNIT_PRICE,136e3),unitCost:e(A.UNIT_COST,106e3),otherDeliveryFee:e(A.OTHER_DELIVERY_FEE,5e3),maxQty:e(A.MAX_QTY,6),businessWhatsapp:A.BUSINESS_WHATSAPP||"",pixelId:A.META_PIXEL_ID||"",siteUrl:A.SITE_URL||""}}function M(A,e,t){let n=U.includes(e),a=n?0:A.otherDeliveryFee;return{free:n,deliveryFee:a,paymentMode:n?"POD":"PREPAY",subtotal:A.unitPrice*t,total:A.unitPrice*t+a}}var K=A=>"\u20A6"+Number(A).toLocaleString("en-NG");var l=(A,e=200,t={})=>new Response(JSON.stringify(A),{status:e,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...t}});function k(A){let t=String(A||"").replace(/\D/g,"");return t.startsWith("234")&&(t=t.slice(3)),t.startsWith("0")&&(t=t.slice(1)),/^[789][01]\d{8}$/.test(t)?"234"+t:null}async function y(A){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(A).trim().toLowerCase()));return[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join("")}var c=(A,e=300)=>String(A??"").replace(/[\u0000-\u001f]/g," ").trim().slice(0,e);async function m(A,e,t,n,a){await A.prepare("INSERT INTO audit(action, ref, before, after) VALUES (?, ?, ?, ?)").bind(e,t??null,n?JSON.stringify(n):null,a?JSON.stringify(a):null).run()}function I(A,e){if(A=String(A),e=String(e),A.length!==e.length)return!1;let t=0;for(let n=0;n<A.length;n++)t|=A.charCodeAt(n)^e.charCodeAt(n);return t===0}var E=()=>new Date(Date.now()+3600*1e3).toISOString().replace("T"," ").slice(0,19);async function v({env:A}){let e=h(A);return l({brand:e.brand,product:e.product,unitPrice:e.unitPrice,otherDeliveryFee:e.otherDeliveryFee,freeCities:U,maxQty:e.maxQty,businessWhatsapp:e.businessWhatsapp,pixelId:e.pixelId},200,{"cache-control":"public, max-age=300"})}function N(A,e){let t=A.payment_mode==="POD"?"Pay on delivery (free delivery)":`PAY FIRST by transfer (incl. ${K(A.delivery_fee)} delivery)`;return[`\u{1F6D2} NEW ORDER ${A.ref}`,`${A.name}`,`\u{1F4DE} +${A.phone}  wa.me/${A.phone}`,`\u{1F4CD} ${A.city}${A.state?", "+A.state:""}`,`${A.address}${A.landmark?" (near "+A.landmark+")":""}`,`\u{1F4E6} ${A.qty} x ${e.product}`,`\u{1F4B0} Total ${K(A.total)}`,`\u{1F4B3} ${t}`,e.siteUrl?`Open: ${e.siteUrl}/admin/#${A.ref}`:""].filter(Boolean).join(`
`)}async function Y(A,e){if(!A.WA_TOKEN||!A.WA_PHONE_NUMBER_ID||!A.OWNER_WHATSAPP)return"skipped";let t={messaging_product:"whatsapp",to:A.OWNER_WHATSAPP,type:"template",template:{name:A.WA_TEMPLATE||"new_order_alert",language:{code:A.WA_TEMPLATE_LANG||"en"},components:[{type:"body",parameters:[{type:"text",text:e.replace(/\n/g," | ").slice(0,1e3)}]}]}},n=await fetch(`https://graph.facebook.com/v21.0/${A.WA_PHONE_NUMBER_ID}/messages`,{method:"POST",headers:{authorization:`Bearer ${A.WA_TOKEN}`,"content-type":"application/json"},body:JSON.stringify(t)});return n.ok?"sent":`error ${n.status}`}async function J(A,e){if(!A.CALLMEBOT_PHONE||!A.CALLMEBOT_KEY)return"skipped";let t=`https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(A.CALLMEBOT_PHONE)}&text=${encodeURIComponent(e)}&apikey=${encodeURIComponent(A.CALLMEBOT_KEY)}`,n=await fetch(t);return n.ok?"sent":`error ${n.status}`}async function q(A,e,t){if(!A.RESEND_KEY||!A.OWNER_EMAIL)return"skipped";let n=await fetch("https://api.resend.com/emails",{method:"POST",headers:{authorization:`Bearer ${A.RESEND_KEY}`,"content-type":"application/json"},body:JSON.stringify({from:A.EMAIL_FROM||"Heartwise Orders <onboarding@resend.dev>",to:[A.OWNER_EMAIL],subject:e,text:t})});return n.ok?"sent":`error ${n.status}`}async function B(A,e,t){let n=N(e,t);return(await Promise.allSettled([Y(A,n),J(A,n),q(A,`New order ${e.ref} \u2013 ${K(e.total)} \u2013 ${e.city}`,n)])).map(o=>o.status==="fulfilled"?o.value:"error")}async function P(A,e,t,n){if(!A.META_PIXEL_ID||!A.META_CAPI_TOKEN)return"skipped";let[a,...o]=String(t.name||"").trim().split(/\s+/),s={ph:[await y(t.phone)],fn:a?[await y(a)]:void 0,ln:o.length?[await y(o.join(" "))]:void 0,ct:t.city?[await y(t.city.replace(/\s/g,""))]:void 0,country:[await y("ng")],external_id:[await y(t.phone)],fbp:t.fbp||void 0,fbc:t.fbc||void 0,client_ip_address:t.client_ip||void 0,client_user_agent:t.user_agent||void 0},i={data:[{event_name:e,event_time:Math.floor(Date.now()/1e3),event_id:`${t.ref}-${e}`,action_source:"website",event_source_url:A.SITE_URL||void 0,user_data:s,custom_data:{currency:"NGN",value:n,content_name:"Heartwise Daily Pack",num_items:t.qty}}],...A.META_TEST_CODE?{test_event_code:A.META_TEST_CODE}:{}},r=await fetch(`https://graph.facebook.com/v21.0/${A.META_PIXEL_ID}/events?access_token=${A.META_CAPI_TOKEN}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)});return r.ok?"sent":`error ${r.status}`}var j=[...U,"Other"];async function R({request:A,env:e,waitUntil:t}){let n;try{n=await A.json()}catch{return l({error:"Bad request"},400)}if(n.company||n.t&&Date.now()-Number(n.t)<3e3)return l({ok:!0,ref:"HW-0000"});let a=h(e),o=c(n.name,80),s=k(n.phone),i=j.includes(n.city)?n.city:null,r=c(n.state,40),d=c(n.address,300),b=c(n.landmark,120),S=Math.min(Math.max(parseInt(n.qty,10)||1,1),a.maxQty),f={};if(o.length<3&&(f.name="Enter your full name."),s||(f.phone="Enter a valid Nigerian phone number."),i||(f.city="Choose your city."),i==="Other"&&r.length<2&&(f.state="Enter your state."),d.length<10&&(f.address="Enter your full delivery address."),Object.keys(f).length)return l({error:"Check the form",errors:f},422);let C=M(a,i,S),u=`HW-${await e.DB.prepare("UPDATE counters SET value = value + 1 WHERE name = 'order' RETURNING value").first("value")}`,p={ref:u,created_at:E(),name:o,phone:s,city:i,state:i==="Other"?r:null,address:d,landmark:b,qty:S,unit_price:a.unitPrice,delivery_fee:C.deliveryFee,total:C.total,unit_cost:a.unitCost,payment_mode:C.paymentMode,source:c(n.source,120),fbp:c(n.fbp,120),fbc:c(n.fbc,200),client_ip:A.headers.get("cf-connecting-ip")||"",user_agent:c(A.headers.get("user-agent"),300)};await e.DB.prepare(`INSERT INTO orders (ref, created_at, name, phone, city, state, address, landmark, qty, unit_price,
      delivery_fee, total, unit_cost, payment_mode, source, fbp, fbc, client_ip, user_agent)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(p.ref,p.created_at,p.name,p.phone,p.city,p.state,p.address,p.landmark,p.qty,p.unit_price,p.delivery_fee,p.total,p.unit_cost,p.payment_mode,p.source,p.fbp,p.fbc,p.client_ip,p.user_agent).run(),await m(e.DB,"order.create",u,null,{total:p.total,city:p.city,qty:p.qty});let z=(async()=>{let D=await B(e,p,a),H=await P(e,"Lead",p,p.total).catch(()=>"error");await m(e.DB,"order.notify",u,null,{whatsappCloud:D[0],callmebot:D[1],email:D[2],capiLead:H})})();return t?t(z):await z,l({ok:!0,ref:u,total:p.total,deliveryFee:p.delivery_fee,paymentMode:p.payment_mode,businessWhatsapp:a.businessWhatsapp})}var V=["new","confirmed","assigned","delivered","cancelled"],Z=["Ads","Rider","Tools","Packaging","Data/Airtime","Bank charges","Other"],T=()=>E().slice(0,7);async function F(A){let{request:e,env:t,params:n}=A,a=(e.headers.get("authorization")||"").replace(/^Bearer\s+/i,"");if(!t.ADMIN_PASSWORD||!I(a,t.ADMIN_PASSWORD))return l({error:"Unauthorised"},401);let o=n.path||[],s=`${e.method} ${o[0]||""}`,i=new URL(e.url),r=t.DB;try{switch(s){case"GET settings":return l({bankDetails:t.BANK_DETAILS||""});case"GET orders":return X(r,i);case"PATCH order":return _(A,o[1]);case"GET summary":return l(await AA(r,i.searchParams.get("month")||T(),h(t)));case"GET expenses":return eA(r,i);case"POST expenses":return tA(r,e);case"DELETE expenses":return nA(r,o[1]);case"GET stock":return l((await r.prepare("SELECT * FROM stock ORDER BY date DESC, id DESC LIMIT 200").all()).results);case"POST stock":return aA(r,e);case"GET reorders":return rA(r,i);case"GET audit":return l((await r.prepare("SELECT * FROM audit ORDER BY id DESC LIMIT 200").all()).results);case"POST revert":return oA(r,o[1]);case"GET export":return sA(r,o[1],i,h(t));default:return l({error:"Not found"},404)}}catch(d){return l({error:String(d.message||d)},500)}}async function X(A,e){let t=e.searchParams.get("status"),n=e.searchParams.get("q"),a=[],o=[];t&&t!=="all"&&(a.push("status = ?"),o.push(t)),n&&(a.push("(ref LIKE ? OR name LIKE ? OR phone LIKE ? OR address LIKE ?)"),o.push(...Array(4).fill(`%${n}%`)));let s=`SELECT * FROM orders ${a.length?"WHERE "+a.join(" AND "):""} ORDER BY id DESC LIMIT 300`;return l((await A.prepare(s).bind(...o).all()).results)}var $=["status","paid","rider","notes","qty","address","landmark","name"];async function L(A,e,t){let n=await A.prepare("SELECT * FROM orders WHERE ref = ?").bind(e).first();if(!n)throw new Error("Order not found");let a={};for(let r of $)r in t&&(a[r]=t[r]);if("status"in a&&!V.includes(a.status))throw new Error("Bad status");"paid"in a&&(a.paid=a.paid?1:0),"qty"in a&&(a.qty=Math.max(1,parseInt(a.qty,10)||1),a.total=n.unit_price*a.qty+n.delivery_fee);for(let r of["rider","notes","address","landmark","name"])r in a&&(a[r]=c(a[r],300));a.status==="delivered"&&!n.delivered_at&&(a.delivered_at=t.delivered_at||E()),a.status&&a.status!=="delivered"&&"delivered_at"in t&&(a.delivered_at=t.delivered_at),a.paid===1&&!n.paid&&(a.paid_at=t.paid_at||E()),a.paid===0&&(a.paid_at=null);let o=Object.keys(a);if(!o.length)return{before:n,after:n};await A.prepare(`UPDATE orders SET ${o.map(r=>`${r} = ?`).join(", ")} WHERE ref = ?`).bind(...o.map(r=>a[r]),e).run();let s=await A.prepare("SELECT * FROM orders WHERE ref = ?").bind(e).first(),i=r=>Object.fromEntries([...o].map(d=>[d,r[d]]));return await m(A,"order.update",e,i(n),i(s)),{before:n,after:s}}async function _({request:A,env:e,waitUntil:t},n){let a=await A.json(),{after:o}=await L(e.DB,n,a);if(o.paid&&!o.capi_sent){let s=P(e,"Purchase",o,o.total).then(async i=>{i==="sent"&&await e.DB.prepare("UPDATE orders SET capi_sent = 1 WHERE ref = ?").bind(n).run(),await m(e.DB,"capi.purchase",n,null,{result:i})}).catch(()=>{});t?t(s):await s}return l(o)}async function AA(A,e,t){let n=(g,...u)=>A.prepare(g).bind(...u).first(),a=await n(`SELECT COUNT(*) n, COALESCE(SUM(qty),0) packs, COALESCE(SUM(unit_price*qty),0) sales,
      COALESCE(SUM(delivery_fee),0) delivery, COALESCE(SUM(unit_cost*qty),0) cogs
      FROM orders WHERE paid = 1 AND status != 'cancelled' AND substr(paid_at,1,7) = ?`,e),o=await n(`SELECT COUNT(*) n,
      SUM(status='delivered') delivered, SUM(status='cancelled') cancelled,
      SUM(status IN ('new','confirmed','assigned')) open
      FROM orders WHERE substr(created_at,1,7) = ?`,e),s=(await A.prepare(`SELECT category, SUM(amount) amount FROM expenses
      WHERE deleted = 0 AND substr(date,1,7) = ? GROUP BY category ORDER BY amount DESC`).bind(e).all()).results,i=s.reduce((g,u)=>g+u.amount,0),r=s.find(g=>g.category==="Ads")?.amount||0,d=(await n("SELECT COALESCE(SUM(packs),0) v FROM stock")).v,b=(await n("SELECT COALESCE(SUM(qty),0) v FROM orders WHERE status = 'delivered'")).v,S=a.sales+a.delivery-a.cogs,f=S-i,C=await n(`SELECT COUNT(DISTINCT phone) total,
      SUM(c > 1) repeat FROM (SELECT phone, COUNT(*) c FROM orders WHERE paid = 1 GROUP BY phone)`);return{month:e,packsSold:a.packs,paidOrders:a.n,sales:a.sales,deliveryIncome:a.delivery,cogs:a.cogs,grossProfit:S,expenses:s,expensesTotal:i,netProfit:f,adSpend:r,costPerSale:a.packs?Math.round(r/a.packs):null,ordersReceived:o.n||0,delivered:o.delivered||0,cancelled:o.cancelled||0,open:o.open||0,stockOnHand:d-b,buyersAllTime:C.total||0,repeatBuyers:C.repeat||0,target:{packs:100,profit:3e6,packsPct:Math.round(a.packs/100*100),profitPct:Math.round(f/3e6*100)},unitPrice:t.unitPrice,unitCost:t.unitCost}}async function eA(A,e){let t=e.searchParams.get("month")||T();return l((await A.prepare("SELECT * FROM expenses WHERE deleted = 0 AND substr(date,1,7) = ? ORDER BY date DESC, id DESC").bind(t).all()).results)}async function tA(A,e){let t=await e.json(),n=Math.round(Number(t.amount)),a=/^\d{4}-\d{2}-\d{2}$/.test(t.date)?t.date:E().slice(0,10),o=Z.includes(t.category)?t.category:"Other";if(!(n>0))return l({error:"Enter an amount"},422);let s=await A.prepare("INSERT INTO expenses(date, category, amount, note, order_ref) VALUES (?,?,?,?,?) RETURNING *").bind(a,o,n,c(t.note,200),c(t.order_ref,20)||null).first();return await m(A,"expense.add",String(s.id),null,s),l(s)}async function nA(A,e){let t=await A.prepare("SELECT * FROM expenses WHERE id = ?").bind(e).first();return t?(await A.prepare("UPDATE expenses SET deleted = 1 WHERE id = ?").bind(e).run(),await m(A,"expense.delete",String(e),t,{deleted:1}),l({ok:!0})):l({error:"Not found"},404)}async function aA(A,e){let t=await e.json(),n=parseInt(t.packs,10);if(!n)return l({error:"Enter number of packs"},422);let a=/^\d{4}-\d{2}-\d{2}$/.test(t.date)?t.date:E().slice(0,10),o=await A.prepare("INSERT INTO stock(date, packs, unit_cost, note) VALUES (?,?,?,?) RETURNING *").bind(a,n,t.unit_cost?Math.round(t.unit_cost):null,c(t.note,200)).first();return await m(A,"stock.add",String(o.id),null,o),l(o)}async function rA(A,e){let t=parseInt(e.searchParams.get("days")||"25",10),n=(await A.prepare(`
    SELECT phone, MAX(name) name, MAX(city) city, COUNT(*) orders, MAX(delivered_at) last_delivered,
           CAST(julianday('now') - julianday(MAX(delivered_at)) AS INTEGER) days_ago
    FROM orders WHERE status = 'delivered'
    GROUP BY phone
    HAVING days_ago >= ?
       AND NOT EXISTS (SELECT 1 FROM orders o2 WHERE o2.phone = orders.phone AND o2.status IN ('new','confirmed','assigned'))
    ORDER BY days_ago DESC LIMIT 200`).bind(t).all()).results;return l(n)}async function oA(A,e){let t=await A.prepare("SELECT * FROM audit WHERE id = ?").bind(e).first();if(!t||!t.before)return l({error:"Nothing to undo for this entry"},422);let n=JSON.parse(t.before);if(t.action==="order.update")await L(A,t.ref,n);else if(t.action==="expense.delete")await A.prepare("UPDATE expenses SET deleted = 0 WHERE id = ?").bind(t.ref).run(),await m(A,"expense.restore",t.ref,{deleted:1},{deleted:0});else return l({error:"This entry type cannot be undone"},422);return l({ok:!0})}var Q=(A,e)=>[e.join(","),...A.map(t=>e.map(n=>`"${String(t[n]??"").replace(/"/g,'""')}"`).join(","))].join(`\r
`),x=(A,e)=>new Response("\uFEFF"+A,{headers:{"content-type":"text/csv; charset=utf-8","content-disposition":`attachment; filename="${e}"`}});async function sA(A,e,t,n){let a=t.searchParams.get("month")||T();if(e==="orders.csv"){let o=(await A.prepare("SELECT * FROM orders ORDER BY id").all()).results;return x(Q(o,["ref","created_at","name","phone","city","state","address","landmark","qty","unit_price","delivery_fee","total","payment_mode","status","paid","paid_at","rider","delivered_at","source","notes"]),"heartwise-orders.csv")}if(e==="ledger.csv"){let o=(await A.prepare("SELECT * FROM orders WHERE paid = 1 AND status != 'cancelled' AND substr(paid_at,1,7) = ? ORDER BY paid_at").bind(a).all()).results,s=(await A.prepare("SELECT * FROM expenses WHERE deleted = 0 AND substr(date,1,7) = ? ORDER BY date").bind(a).all()).results,i=[];for(let r of o){let d=r.paid_at.slice(0,10);i.push({date:d,ref:r.ref,type:"Income",account:"Sales",description:`${r.qty} pack(s) \u2013 ${r.name}`,amount:r.unit_price*r.qty}),r.delivery_fee&&i.push({date:d,ref:r.ref,type:"Income",account:"Delivery fees",description:r.city,amount:r.delivery_fee}),i.push({date:d,ref:r.ref,type:"Cost of sales",account:"Stock used",description:`${r.qty} x ${r.unit_cost}`,amount:-r.unit_cost*r.qty})}for(let r of s)i.push({date:r.date,ref:r.order_ref||"",type:"Expense",account:r.category,description:r.note||"",amount:-r.amount});return i.sort((r,d)=>r.date.localeCompare(d.date)),x(Q(i,["date","ref","type","account","description","amount"]),`heartwise-ledger-${a}.csv`)}if(e==="meta-audience.csv"){let o=(await A.prepare(`SELECT phone, MAX(name) name, MAX(city) city, SUM(total) value FROM orders
        WHERE paid = 1 GROUP BY phone`).all()).results.map(s=>{let[i,...r]=String(s.name).split(/\s+/);return{phone:"+"+s.phone,fn:i,ln:r.join(" "),ct:s.city,country:"NG",value:s.value}});return x(Q(o,["phone","fn","ln","ct","country","value"]),"heartwise-buyers-for-meta.csv")}return l({error:"Unknown export"},404)}var lA=A=>Uint8Array.from(atob(A),e=>e.charCodeAt(0));function G(A){A.endsWith("/")&&(A+="index.html");let e=w[A]||w[A+"/index.html"]||w[A+".html"];if(!e)return null;let t=e.t.startsWith("image/")?"public, max-age=604800":"public, max-age=300";return new Response(e.b?lA(e.d):e.d,{headers:{"content-type":e.t,"cache-control":t,"x-content-type-options":"nosniff"}})}var DA={async fetch(A,e,t){let n=new URL(A.url),a=n.pathname,o={request:A,env:e,params:{},waitUntil:s=>t.waitUntil(s)};return a==="/api/config"&&A.method==="GET"?v(o):a==="/api/order"&&A.method==="POST"?R(o):a.startsWith("/api/admin/")?(o.params.path=a.slice(11).split("/").filter(Boolean),F(o)):a.startsWith("/api/")?new Response("Not found",{status:404}):a==="/admin"?Response.redirect(n.origin+"/admin/",301):G(a)||G("/index.html")}};export{DA as default};
