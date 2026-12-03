/**
 * Order domain: validation, totals snapshot and persistence.
 *
 * Storage is a single JSON document on disk (data/orders.json). It is enough
 * for a one-operator dropship store and survives redeploys if you mount a
 * persistent volume via DATA_DIR. Swapping in Postgres later only requires
 * replacing the read/write functions at the bottom of this file.
 */

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { MAX_QTY_PER_LINE, normalizeLine } from './cart.js';
import { basketTotals, sourcingEconomics } from './pricing.js';
import { isNigerianState, normalizePhone } from './nigeria.js';

export const ORDER_STATUSES = [
  'pending_payment',
  'paid',
  'sourcing',
  'shipped',
  'delivered',
  'cancelled',
];

export const STATUS_LABELS = {
  pending_payment: 'Awaiting payment',
  paid: 'Paid — to source',
  sourcing: 'Sourcing on Alibaba',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function trimmed(value) {
  return typeof value === 'string' ? value.trim() : '';
}

/** Validate the customer/address block. Returns a field -> message map. */
export function validateCustomer(customer = {}) {
  const errors = {};

  const fullName = trimmed(customer.fullName);
  if (fullName.length < 2) errors.fullName = 'Enter your full name.';
  else if (fullName.length > 80) errors.fullName = 'Keep the name under 80 characters.';
  else if (!/^[\p{L}\p{M}'.\- ]+$/u.test(fullName)) {
    errors.fullName = 'Use letters, spaces, apostrophes and hyphens only.';
  }

  const email = trimmed(customer.email).toLowerCase();
  if (!email) errors.email = 'Enter your email address.';
  else if (!EMAIL_RE.test(email) || email.length > 120) {
    errors.email = 'Enter a valid email address.';
  }

  const phone = normalizePhone(customer.phone);
  if (!phone) errors.phone = 'Enter a Nigerian mobile number, e.g. 0803 123 4567.';

  return { errors, customer: { fullName, email, phone: phone ?? '' } };
}

/** Validate the delivery block. */
export function validateDelivery(delivery = {}) {
  const errors = {};
  const method = delivery.method === 'pickup' ? 'pickup' : 'delivery';

  if (method === 'pickup') {
    return {
      errors,
      delivery: {
        method,
        address: '',
        city: 'Lekki',
        state: 'Lagos',
        notes: trimmed(delivery.notes).slice(0, 400),
      },
    };
  }

  const address = trimmed(delivery.address);
  if (address.length < 8) errors.address = 'Enter your street address (min. 8 characters).';
  else if (address.length > 160) errors.address = 'Keep the address under 160 characters.';

  const city = trimmed(delivery.city);
  if (city.length < 2) errors.city = 'Enter your city or town.';
  else if (city.length > 60) errors.city = 'Keep the city under 60 characters.';

  const state = trimmed(delivery.state);
  if (!isNigerianState(state)) errors.state = 'Select your state.';

  const notes = trimmed(delivery.notes);
  if (notes.length > 400) errors.notes = 'Keep delivery notes under 400 characters.';

  return { errors, delivery: { method, address, city, state, notes } };
}

/**
 * Validate raw cart items against the catalogue.
 * Returns priced lines (server prices, not browser prices) or field errors.
 */
export function validateItems(rawItems, getProduct) {
  const errors = [];
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return { errors: ['Your cart is empty.'], lines: [] };
  }
  if (rawItems.length > 20) {
    return { errors: ['Too many different items in one order (max 20).'], lines: [] };
  }

  const lines = [];
  const seen = new Set();

  for (const raw of rawItems) {
    // Check the raw quantity first: normalizeLine clamps, and silently shrinking
    // a customer's order would hide a tampered or mistakenly huge basket.
    const rawQty = Math.round(Number(raw?.qty));
    if (Number.isFinite(rawQty) && rawQty > MAX_QTY_PER_LINE) {
      errors.push(`Max ${MAX_QTY_PER_LINE} units per size and colour.`);
      continue;
    }

    const line = normalizeLine(raw);
    if (!line) {
      errors.push('One of the items in your cart is malformed.');
      continue;
    }

    const product = getProduct(line.slug);
    if (!product) {
      errors.push(`"${line.slug}" is no longer available.`);
      continue;
    }
    if (!product.sizes.includes(line.size)) {
      errors.push(`${product.name}: size ${line.size} is not available.`);
      continue;
    }
    if (!product.colors.some((c) => c.name === line.color)) {
      errors.push(`${product.name}: colour ${line.color} is not available.`);
      continue;
    }

    const key = `${line.slug}::${line.size}::${line.color}`;
    if (seen.has(key)) continue;
    seen.add(key);

    if (line.qty > MAX_QTY_PER_LINE) {
      errors.push(`${product.name}: max ${MAX_QTY_PER_LINE} per size and colour.`);
      continue;
    }

    lines.push({
      slug: product.slug,
      name: product.name,
      size: line.size,
      color: line.color,
      qty: line.qty,
      unitPriceNgn: product.priceNgn,
      lineTotalNgn: product.priceNgn * line.qty,
      supplierCostUsd: product.supplier.costUsd,
    });
  }

  return { errors, lines };
}

function randomSuffix(length = 5) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i += 1) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

/** THR-251202-K7F2Q */
export function generateOrderNumber(now = new Date()) {
  const stamp = [
    String(now.getFullYear()).slice(2),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('');
  return `THR-${stamp}-${randomSuffix()}`;
}

/**
 * Pure order assembly — no I/O, so tests can pin the exact shape.
 * `lines` must come from validateItems() (server-priced).
 */
export function buildOrder({ number, customer, delivery, lines, now = new Date() }) {
  const totals = basketTotals(lines, delivery.method);
  const sourcing = sourcingEconomics(lines);

  return {
    number: number ?? generateOrderNumber(now),
    createdAt: now.toISOString(),
    status: 'pending_payment',
    customer,
    delivery,
    items: lines,
    totals,
    sourcing,
    history: [{ status: 'pending_payment', at: now.toISOString() }],
  };
}

/** Everything a customer must fix, flattened for the checkout form. */
export function validateCheckout(payload, getProduct) {
  const { errors: customerErrors, customer } = validateCustomer(payload?.customer);
  const { errors: deliveryErrors, delivery } = validateDelivery(payload?.delivery);
  const { errors: itemErrors, lines } = validateItems(payload?.items, getProduct);

  const errors = { ...customerErrors, ...deliveryErrors };
  if (itemErrors.length) errors.items = itemErrors.join(' ');

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    customer,
    delivery,
    lines,
  };
}

/* ------------------------------------------------------------------ */
/* Persistence                                                         */
/* ------------------------------------------------------------------ */

function dataDir() {
  return process.env.DATA_DIR || path.join(process.cwd(), 'data');
}

function ordersFile() {
  return path.join(dataDir(), 'orders.json');
}

let writeQueue = Promise.resolve();

function serialized(task) {
  const run = writeQueue.then(task, task);
  // Keep the chain alive even if this task rejects.
  writeQueue = run.catch(() => {});
  return run;
}

async function readAll() {
  try {
    const raw = await fs.readFile(ordersFile(), 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed?.orders) ? parsed.orders : [];
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

async function writeAll(orders) {
  const dir = dataDir();
  await fs.mkdir(dir, { recursive: true });
  const target = ordersFile();
  const temp = `${target}.${process.pid}.tmp`;
  await fs.writeFile(temp, JSON.stringify({ orders }, null, 2), 'utf8');
  await fs.rename(temp, target);
}

export async function listOrders() {
  const orders = await readAll();
  return orders.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

export async function getOrderByNumber(number) {
  const wanted = String(number ?? '').trim().toUpperCase();
  if (!wanted) return null;
  const orders = await readAll();
  return orders.find((order) => order.number === wanted) ?? null;
}

/** Persist a built order, retrying if the generated number already exists. */
export async function saveOrder(order) {
  return serialized(async () => {
    const orders = await readAll();
    let number = order.number;
    let attempt = 0;
    while (orders.some((existing) => existing.number === number) && attempt < 5) {
      number = generateOrderNumber(new Date());
      attempt += 1;
    }
    if (orders.some((existing) => existing.number === number)) {
      throw new Error('Could not allocate a unique order number.');
    }

    const stored = { ...order, number };
    orders.push(stored);
    await writeAll(orders);
    return stored;
  });
}

export async function updateOrderStatus(number, status, note = '') {
  if (!ORDER_STATUSES.includes(status)) {
    throw new RangeError(`Unknown status: ${status}`);
  }

  return serialized(async () => {
    const orders = await readAll();
    const index = orders.findIndex((order) => order.number === String(number));
    if (index === -1) return null;

    const current = orders[index];
    const at = new Date().toISOString();
    const updated = {
      ...current,
      status,
      history: [...(current.history ?? []), { status, at, note: note || undefined }],
    };
    orders[index] = updated;
    await writeAll(orders);
    return updated;
  });
}

/** Dashboard headline numbers. */
export function summariseOrders(orders) {
  const list = Array.isArray(orders) ? orders : [];
  const paidish = list.filter((order) => order.status !== 'cancelled');
  const revenueNgn = paidish.reduce((sum, order) => sum + order.totals.totalNgn, 0);
  const sourcingCostNgn = paidish.reduce((sum, order) => sum + order.sourcing.estimatedCostNgn, 0);
  const units = paidish.reduce(
    (sum, order) => sum + order.items.reduce((n, item) => n + item.qty, 0),
    0,
  );

  return {
    orderCount: list.length,
    openCount: list.filter((order) => ['pending_payment', 'paid', 'sourcing'].includes(order.status))
      .length,
    units,
    revenueNgn,
    sourcingCostNgn,
    grossMarginNgn: revenueNgn - sourcingCostNgn,
    grossMarginPct: revenueNgn > 0 ? ((revenueNgn - sourcingCostNgn) / revenueNgn) * 100 : 0,
  };
}
