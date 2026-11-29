-- Heartwise database (Cloudflare D1 / SQLite)
-- One database holds every order, expense, stock movement and audit entry.

CREATE TABLE IF NOT EXISTS orders (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  ref           TEXT UNIQUE NOT NULL,              -- eg HW-1001
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  name          TEXT NOT NULL,
  phone         TEXT NOT NULL,                     -- normalised 234XXXXXXXXXX
  city          TEXT NOT NULL,                     -- Lagos | Abuja | Port Harcourt | Warri | Other
  state         TEXT,
  address       TEXT NOT NULL,
  landmark      TEXT,
  qty           INTEGER NOT NULL DEFAULT 1,
  unit_price    INTEGER NOT NULL,
  delivery_fee  INTEGER NOT NULL DEFAULT 0,
  total         INTEGER NOT NULL,
  unit_cost     INTEGER NOT NULL,                  -- cost of one pack at time of order
  payment_mode  TEXT NOT NULL,                     -- POD (pay on delivery) | PREPAY
  status        TEXT NOT NULL DEFAULT 'new',       -- new | confirmed | assigned | delivered | cancelled
  paid          INTEGER NOT NULL DEFAULT 0,
  paid_at       TEXT,
  rider         TEXT,
  delivered_at  TEXT,
  source        TEXT,                              -- utm_source / ad name
  fbp           TEXT,
  fbc           TEXT,
  client_ip     TEXT,
  user_agent    TEXT,
  notes         TEXT,
  capi_sent     INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_phone   ON orders(phone);

CREATE TABLE IF NOT EXISTS expenses (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  date        TEXT NOT NULL,                       -- YYYY-MM-DD
  category    TEXT NOT NULL,                       -- Ads | Rider | Tools | Packaging | Data/Airtime | Other
  amount      INTEGER NOT NULL,
  note        TEXT,
  order_ref   TEXT,
  deleted     INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS stock (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  date        TEXT NOT NULL,
  packs       INTEGER NOT NULL,                    -- packs received (+) or written off (-)
  unit_cost   INTEGER,
  note        TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Every change is logged with the old value, so any correction can be reverted.
CREATE TABLE IF NOT EXISTS audit (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  at      TEXT NOT NULL DEFAULT (datetime('now')),
  action  TEXT NOT NULL,
  ref     TEXT,
  before  TEXT,
  after   TEXT
);

CREATE TABLE IF NOT EXISTS counters (name TEXT PRIMARY KEY, value INTEGER NOT NULL);
INSERT OR IGNORE INTO counters(name, value) VALUES ('order', 1000);
