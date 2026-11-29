// Owner-only API: orders, riders, stock, expenses, books, exports and undo.
// Every request must carry:  Authorization: Bearer <ADMIN_PASSWORD>
import { json, audit, timingSafeEqual, lagosNow, clean } from '../../_lib/util.js';
import { config } from '../../_lib/config.js';
import { sendEvent } from '../../_lib/capi.js';

const STATUSES = ['new', 'confirmed', 'assigned', 'delivered', 'cancelled'];
const EXPENSE_CATS = ['Ads', 'Rider', 'Tools', 'Packaging', 'Data/Airtime', 'Bank charges', 'Other'];
const thisMonth = () => lagosNow().slice(0, 7);

export async function onRequest(ctx) {
  const { request, env, params } = ctx;
  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!env.ADMIN_PASSWORD || !timingSafeEqual(token, env.ADMIN_PASSWORD)) return json({ error: 'Unauthorised' }, 401);

  const parts = params.path || [];
  const route = `${request.method} ${parts[0] || ''}`;
  const url = new URL(request.url);
  const db = env.DB;

  try {
    switch (route) {
      case 'GET settings': return json({ bankDetails: env.BANK_DETAILS || '' });
      case 'GET orders': return listOrders(db, url);
      case 'PATCH order': return updateOrder(ctx, parts[1]);
      case 'GET summary': return json(await summary(db, url.searchParams.get('month') || thisMonth(), config(env)));
      case 'GET expenses': return listExpenses(db, url);
      case 'POST expenses': return addExpense(db, request);
      case 'DELETE expenses': return deleteExpense(db, parts[1]);
      case 'GET stock': return json((await db.prepare('SELECT * FROM stock ORDER BY date DESC, id DESC LIMIT 200').all()).results);
      case 'POST stock': return addStock(db, request);
      case 'GET reorders': return reorders(db, url);
      case 'GET audit': return json((await db.prepare('SELECT * FROM audit ORDER BY id DESC LIMIT 200').all()).results);
      case 'POST revert': return revert(db, parts[1]);
      case 'GET export': return exportCsv(db, parts[1], url, config(env));
      default: return json({ error: 'Not found' }, 404);
    }
  } catch (e) {
    return json({ error: String(e.message || e) }, 500);
  }
}

async function listOrders(db, url) {
  const status = url.searchParams.get('status');
  const q = url.searchParams.get('q');
  const where = [], args = [];
  if (status && status !== 'all') { where.push('status = ?'); args.push(status); }
  if (q) { where.push('(ref LIKE ? OR name LIKE ? OR phone LIKE ? OR address LIKE ?)'); args.push(...Array(4).fill(`%${q}%`)); }
  const sql = `SELECT * FROM orders ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY id DESC LIMIT 300`;
  return json((await db.prepare(sql).bind(...args).all()).results);
}

const EDITABLE = ['status', 'paid', 'rider', 'notes', 'qty', 'address', 'landmark', 'name'];

async function applyOrderChange(db, ref, changes) {
  const before = await db.prepare('SELECT * FROM orders WHERE ref = ?').bind(ref).first();
  if (!before) throw new Error('Order not found');
  const set = {};
  for (const k of EDITABLE) if (k in changes) set[k] = changes[k];
  if ('status' in set && !STATUSES.includes(set.status)) throw new Error('Bad status');
  if ('paid' in set) set.paid = set.paid ? 1 : 0;
  if ('qty' in set) {
    set.qty = Math.max(1, parseInt(set.qty, 10) || 1);
    set.total = before.unit_price * set.qty + before.delivery_fee;
  }
  for (const k of ['rider', 'notes', 'address', 'landmark', 'name']) if (k in set) set[k] = clean(set[k], 300);
  // Dates follow the changes. They also honour values passed back by an undo.
  if (set.status === 'delivered' && !before.delivered_at) set.delivered_at = changes.delivered_at || lagosNow();
  if (set.status && set.status !== 'delivered' && 'delivered_at' in changes) set.delivered_at = changes.delivered_at;
  if (set.paid === 1 && !before.paid) set.paid_at = changes.paid_at || lagosNow();
  if (set.paid === 0) set.paid_at = null;
  const keys = Object.keys(set);
  if (!keys.length) return { before, after: before };
  await db.prepare(`UPDATE orders SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE ref = ?`).bind(...keys.map((k) => set[k]), ref).run();
  const after = await db.prepare('SELECT * FROM orders WHERE ref = ?').bind(ref).first();
  const pick = (o) => Object.fromEntries([...keys].map((k) => [k, o[k]]));
  await audit(db, 'order.update', ref, pick(before), pick(after));
  return { before, after };
}

async function updateOrder({ request, env, waitUntil }, ref) {
  const changes = await request.json();
  const { after } = await applyOrderChange(env.DB, ref, changes);
  // When money arrives, tell Meta "Purchase" once. This trains ads to find real buyers.
  if (after.paid && !after.capi_sent) {
    const job = sendEvent(env, 'Purchase', after, after.total).then(async (r) => {
      if (r === 'sent') await env.DB.prepare('UPDATE orders SET capi_sent = 1 WHERE ref = ?').bind(ref).run();
      await audit(env.DB, 'capi.purchase', ref, null, { result: r });
    }).catch(() => {});
    if (waitUntil) waitUntil(job); else await job;
  }
  return json(after);
}

async function summary(db, month, cfg) {
  const one = (sql, ...a) => db.prepare(sql).bind(...a).first();
  const sales = await one(`SELECT COUNT(*) n, COALESCE(SUM(qty),0) packs, COALESCE(SUM(unit_price*qty),0) sales,
      COALESCE(SUM(delivery_fee),0) delivery, COALESCE(SUM(unit_cost*qty),0) cogs
      FROM orders WHERE paid = 1 AND status != 'cancelled' AND substr(paid_at,1,7) = ?`, month);
  const received = await one(`SELECT COUNT(*) n,
      SUM(status='delivered') delivered, SUM(status='cancelled') cancelled,
      SUM(status IN ('new','confirmed','assigned')) open
      FROM orders WHERE substr(created_at,1,7) = ?`, month);
  const exp = (await db.prepare(`SELECT category, SUM(amount) amount FROM expenses
      WHERE deleted = 0 AND substr(date,1,7) = ? GROUP BY category ORDER BY amount DESC`).bind(month).all()).results;
  const expTotal = exp.reduce((s, e) => s + e.amount, 0);
  const ads = exp.find((e) => e.category === 'Ads')?.amount || 0;
  const stockIn = (await one('SELECT COALESCE(SUM(packs),0) v FROM stock')).v;
  const stockOut = (await one("SELECT COALESCE(SUM(qty),0) v FROM orders WHERE status = 'delivered'")).v;
  const gross = sales.sales + sales.delivery - sales.cogs;
  const net = gross - expTotal;
  const buyers = await one(`SELECT COUNT(DISTINCT phone) total,
      SUM(c > 1) repeat FROM (SELECT phone, COUNT(*) c FROM orders WHERE paid = 1 GROUP BY phone)`);
  return {
    month,
    packsSold: sales.packs, paidOrders: sales.n,
    sales: sales.sales, deliveryIncome: sales.delivery, cogs: sales.cogs, grossProfit: gross,
    expenses: exp, expensesTotal: expTotal, netProfit: net,
    adSpend: ads, costPerSale: sales.packs ? Math.round(ads / sales.packs) : null,
    ordersReceived: received.n || 0, delivered: received.delivered || 0, cancelled: received.cancelled || 0, open: received.open || 0,
    stockOnHand: stockIn - stockOut,
    buyersAllTime: buyers.total || 0, repeatBuyers: buyers.repeat || 0,
    target: { packs: 100, profit: 3000000, packsPct: Math.round((sales.packs / 100) * 100), profitPct: Math.round((net / 3000000) * 100) },
    unitPrice: cfg.unitPrice, unitCost: cfg.unitCost,
  };
}

async function listExpenses(db, url) {
  const month = url.searchParams.get('month') || thisMonth();
  return json((await db.prepare('SELECT * FROM expenses WHERE deleted = 0 AND substr(date,1,7) = ? ORDER BY date DESC, id DESC').bind(month).all()).results);
}

async function addExpense(db, request) {
  const b = await request.json();
  const amount = Math.round(Number(b.amount));
  const date = /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : lagosNow().slice(0, 10);
  const category = EXPENSE_CATS.includes(b.category) ? b.category : 'Other';
  if (!(amount > 0)) return json({ error: 'Enter an amount' }, 422);
  const r = await db.prepare('INSERT INTO expenses(date, category, amount, note, order_ref) VALUES (?,?,?,?,?) RETURNING *')
    .bind(date, category, amount, clean(b.note, 200), clean(b.order_ref, 20) || null).first();
  await audit(db, 'expense.add', String(r.id), null, r);
  return json(r);
}

async function deleteExpense(db, id) {
  const before = await db.prepare('SELECT * FROM expenses WHERE id = ?').bind(id).first();
  if (!before) return json({ error: 'Not found' }, 404);
  await db.prepare('UPDATE expenses SET deleted = 1 WHERE id = ?').bind(id).run();
  await audit(db, 'expense.delete', String(id), before, { deleted: 1 });
  return json({ ok: true });
}

async function addStock(db, request) {
  const b = await request.json();
  const packs = parseInt(b.packs, 10);
  if (!packs) return json({ error: 'Enter number of packs' }, 422);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : lagosNow().slice(0, 10);
  const r = await db.prepare('INSERT INTO stock(date, packs, unit_cost, note) VALUES (?,?,?,?) RETURNING *')
    .bind(date, packs, b.unit_cost ? Math.round(b.unit_cost) : null, clean(b.note, 200)).first();
  await audit(db, 'stock.add', String(r.id), null, r);
  return json(r);
}

// Customers whose last delivered pack is 25+ days old and who have no newer order: time to remind.
async function reorders(db, url) {
  const days = parseInt(url.searchParams.get('days') || '25', 10);
  const rows = (await db.prepare(`
    SELECT phone, MAX(name) name, MAX(city) city, COUNT(*) orders, MAX(delivered_at) last_delivered,
           CAST(julianday('now') - julianday(MAX(delivered_at)) AS INTEGER) days_ago
    FROM orders WHERE status = 'delivered'
    GROUP BY phone
    HAVING days_ago >= ?
       AND NOT EXISTS (SELECT 1 FROM orders o2 WHERE o2.phone = orders.phone AND o2.status IN ('new','confirmed','assigned'))
    ORDER BY days_ago DESC LIMIT 200`).bind(days).all()).results;
  return json(rows);
}

// Undo a logged change by writing the "before" values back.
async function revert(db, auditId) {
  const a = await db.prepare('SELECT * FROM audit WHERE id = ?').bind(auditId).first();
  if (!a || !a.before) return json({ error: 'Nothing to undo for this entry' }, 422);
  const before = JSON.parse(a.before);
  if (a.action === 'order.update') {
    await applyOrderChange(db, a.ref, before);
  } else if (a.action === 'expense.delete') {
    await db.prepare('UPDATE expenses SET deleted = 0 WHERE id = ?').bind(a.ref).run();
    await audit(db, 'expense.restore', a.ref, { deleted: 1 }, { deleted: 0 });
  } else {
    return json({ error: 'This entry type cannot be undone' }, 422);
  }
  return json({ ok: true });
}

const csv = (rows, cols) =>
  [cols.join(','), ...rows.map((r) => cols.map((c) => `"${String(r[c] ?? '').replace(/"/g, '""')}"`).join(','))].join('\r\n');
const csvResp = (body, name) => new Response('﻿' + body, {
  headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="${name}"` },
});

async function exportCsv(db, what, url, cfg) {
  const month = url.searchParams.get('month') || thisMonth();
  if (what === 'orders.csv') {
    const rows = (await db.prepare('SELECT * FROM orders ORDER BY id').all()).results;
    return csvResp(csv(rows, ['ref', 'created_at', 'name', 'phone', 'city', 'state', 'address', 'landmark', 'qty', 'unit_price',
      'delivery_fee', 'total', 'payment_mode', 'status', 'paid', 'paid_at', 'rider', 'delivered_at', 'source', 'notes']), 'heartwise-orders.csv');
  }
  if (what === 'ledger.csv') {
    const orders = (await db.prepare("SELECT * FROM orders WHERE paid = 1 AND status != 'cancelled' AND substr(paid_at,1,7) = ? ORDER BY paid_at").bind(month).all()).results;
    const exps = (await db.prepare('SELECT * FROM expenses WHERE deleted = 0 AND substr(date,1,7) = ? ORDER BY date').bind(month).all()).results;
    const rows = [];
    for (const o of orders) {
      const d = o.paid_at.slice(0, 10);
      rows.push({ date: d, ref: o.ref, type: 'Income', account: 'Sales', description: `${o.qty} pack(s) – ${o.name}`, amount: o.unit_price * o.qty });
      if (o.delivery_fee) rows.push({ date: d, ref: o.ref, type: 'Income', account: 'Delivery fees', description: o.city, amount: o.delivery_fee });
      rows.push({ date: d, ref: o.ref, type: 'Cost of sales', account: 'Stock used', description: `${o.qty} x ${o.unit_cost}`, amount: -o.unit_cost * o.qty });
    }
    for (const e of exps) rows.push({ date: e.date, ref: e.order_ref || '', type: 'Expense', account: e.category, description: e.note || '', amount: -e.amount });
    rows.sort((a, b) => a.date.localeCompare(b.date));
    return csvResp(csv(rows, ['date', 'ref', 'type', 'account', 'description', 'amount']), `heartwise-ledger-${month}.csv`);
  }
  if (what === 'meta-audience.csv') {
    // Upload to Meta Ads Manager > Audiences > Custom audience > Customer list. Then build a lookalike.
    const rows = (await db.prepare(`SELECT phone, MAX(name) name, MAX(city) city, SUM(total) value FROM orders
        WHERE paid = 1 GROUP BY phone`).all()).results.map((r) => {
      const [fn, ...ln] = String(r.name).split(/\s+/);
      return { phone: '+' + r.phone, fn, ln: ln.join(' '), ct: r.city, country: 'NG', value: r.value };
    });
    return csvResp(csv(rows, ['phone', 'fn', 'ln', 'ct', 'country', 'value']), 'heartwise-buyers-for-meta.csv');
  }
  return json({ error: 'Unknown export' }, 404);
}
