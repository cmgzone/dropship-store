import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { getProduct } from '../lib/catalog.js';
import { normalizePhone, isKenyanCounty } from '../lib/kenya.js';
import {
  STATUS_LABELS,
  ORDER_STATUSES,
  buildOrder,
  generateOrderNumber,
  getOrderByNumber,
  listOrders,
  saveOrder,
  summariseOrders,
  updateOrderStatus,
  validateCheckout,
  validateCustomer,
  validateItems,
} from '../lib/orders.js';

const goodCustomer = {
  fullName: 'Adaeze Okafor',
  email: 'Adaeze@Example.com',
  phone: '0712 345 678',
};

const goodDelivery = {
  method: 'delivery',
  address: 'Links Road, Nyali',
  city: 'Mombasa',
  state: 'Mombasa',
  notes: 'Call on arrival',
};

test('Kenyan phone numbers are normalised and validated', () => {
  assert.equal(normalizePhone('0712345678'), '+254712345678');
  assert.equal(normalizePhone('712345678'), '+254712345678');
  assert.equal(normalizePhone('+254 712 345 678'), '+254712345678');
  assert.equal(normalizePhone('254712345678'), '+254712345678');
  assert.equal(normalizePhone('0112345678'), '+254112345678');
  assert.equal(normalizePhone('0703123456'), '+254703123456');
  assert.equal(normalizePhone('070312345'), null, 'too short');
  assert.equal(normalizePhone('0999123456'), null, 'not a mobile prefix');
  assert.equal(normalizePhone(''), null);
});

test('county list accepts Mombasa and rejects unknown values', () => {
  assert.equal(isKenyanCounty('Mombasa'), true);
  assert.equal(isKenyanCounty('Nairobi'), true);
  assert.equal(isKenyanCounty('Lagos'), false);
});

test('customer validation reports each broken field', () => {
  const empty = validateCustomer({});
  assert.deepEqual(Object.keys(empty.errors).sort(), ['email', 'fullName', 'phone']);

  const bad = validateCustomer({ fullName: 'A1', email: 'not-an-email', phone: '123' });
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);

  const good = validateCustomer(goodCustomer);
  assert.deepEqual(good.errors, {});
  assert.equal(good.customer.email, 'adaeze@example.com');
  assert.equal(good.customer.phone, '+254712345678');
});

test('items are priced from the catalogue, not from the client', () => {
  const { lines, errors } = validateItems(
    [
      { slug: 'oversized-heavyweight-hoodie', size: 'M', color: 'Bone', qty: 1, unitPriceKes: 1 },
      { slug: 'relaxed-linen-shirt', size: 'XXL', color: 'Ink', qty: 2 },
    ],
    getProduct,
  );

  assert.deepEqual(errors, []);
  assert.equal(lines[0].unitPriceKes, 5250);
  assert.equal(lines[1].lineTotalKes, 8000);
  assert.equal(lines[1].supplierCostUsd, 6.8);
});

test('invalid variants and oversized quantities are rejected', () => {
  const { errors } = validateItems(
    [
      { slug: 'relaxed-linen-shirt', size: 'XXXL', color: 'Ink', qty: 1 },
      { slug: 'relaxed-linen-shirt', size: 'M', color: 'Neon', qty: 1 },
      { slug: 'relaxed-linen-shirt', size: 'M', color: 'Ink', qty: 99 },
    ],
    getProduct,
  );

  assert.equal(errors.length, 3);
  assert.ok(errors[0].includes('size XXXL'));
  assert.ok(errors[1].includes('colour Neon'));
  assert.match(errors[2], /max 10/i);
});

test('checkout validation accepts a complete order and reports the whole picture', () => {
  const result = validateCheckout(
    {
      customer: goodCustomer,
      delivery: goodDelivery,
      items: [{ slug: 'heavyweight-cotton-tee', size: 'M', color: 'White', qty: 3 }],
    },
    getProduct,
  );

  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.lines.length, 1);
});

test('checkout validation rejects a missing address and empty cart', () => {
  const result = validateCheckout(
    { customer: goodCustomer, delivery: { method: 'delivery' }, items: [] },
    getProduct,
  );

  assert.equal(result.ok, false);
  assert.ok(result.errors.address);
  assert.ok(result.errors.city);
  assert.ok(result.errors.state);
  assert.ok(result.errors.items.includes('empty'));
});

test('order numbers are unique, prefixed and date-stamped', () => {
  const now = new Date('2026-12-02T10:00:00Z');
  const numbers = new Set();
  for (let i = 0; i < 500; i += 1) numbers.add(generateOrderNumber(now));
  assert.equal(numbers.size, 500, 'order numbers must not collide');
  for (const number of numbers) assert.match(number, /^THR-261202-[A-Z2-9]{5}$/);
});

test('buildOrder snapshots totals, margins and history', () => {
  const lines = [
    {
      slug: 'heavyweight-cotton-tee',
      name: 'Heavyweight Cotton Tee',
      size: 'M',
      color: 'White',
      qty: 2,
      unitPriceKes: 2800,
      lineTotalKes: 5600,
      supplierCostUsd: 4.3,
    },
  ];
  const order = buildOrder({
    customer: { fullName: 'Adaeze Okafor', email: 'a@example.com', phone: '+254712345678' },
    delivery: goodDelivery,
    lines,
    now: new Date('2026-12-02T10:00:00Z'),
  });

  assert.equal(order.status, 'pending_payment');
  assert.equal(order.totals.subtotalKes, 5600);
  assert.equal(order.totals.shippingKes, 300);
  assert.equal(order.totals.totalKes, 5900);
  assert.equal(order.sourcing.revenueKes, 5600);
  assert.ok(order.sourcing.grossMarginKes > 0);
  assert.deepEqual(order.history, [
    { status: 'pending_payment', at: '2026-12-02T10:00:00.000Z' },
  ]);
  assert.ok(STATUS_LABELS[order.status]);
});

test('pickup orders carry no shipping fee', () => {
  const order = buildOrder({
    customer: goodCustomer,
    delivery: { ...goodDelivery, method: 'pickup' },
    lines: [{ unitPriceKes: 20000, qty: 1, supplierCostUsd: 5 }],
  });
  assert.equal(order.totals.shippingKes, 0);
  assert.equal(order.totals.totalKes, 20000);
});

test('orders persist to disk, can be read back and moved through statuses', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'threadline-orders-'));
  const previous = process.env.DATA_DIR;
  process.env.DATA_DIR = dir;

  try {
    const order = buildOrder({
      customer: { fullName: 'Adaeze Okafor', email: 'a@example.com', phone: '+254712345678' },
      delivery: goodDelivery,
      lines: [{ slug: 'heavyweight-cotton-tee', unitPriceKes: 2800, qty: 1, supplierCostUsd: 4.3 }],
    });

    const saved = await saveOrder(order);
    assert.equal(saved.number, order.number);

    const listed = await listOrders();
    assert.equal(listed.length, 1);
    assert.equal(listed[0].number, order.number);

    const fetched = await getOrderByNumber(order.number.toLowerCase());
    assert.equal(fetched.number, order.number);

    const updated = await updateOrderStatus(order.number, 'paid', 'Transfer confirmed');
    assert.equal(updated.status, 'paid');
    assert.equal(updated.history.length, 2);
    assert.equal(updated.history[1].note, 'Transfer confirmed');

    await assert.rejects(() => updateOrderStatus(order.number, 'teleported'), RangeError);
    assert.equal(await updateOrderStatus('THR-NOPE', 'paid'), null);

    const summary = summariseOrders(await listOrders());
    assert.equal(summary.orderCount, 1);
    assert.equal(summary.units, 1);
    assert.ok(summary.revenueKes > 0);
    assert.ok(summary.grossMarginKes > 0);
  } finally {
    if (previous === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previous;
    await rm(dir, { recursive: true, force: true });
  }
});

test('concurrent saves do not lose orders', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'threadline-concurrent-'));
  const previous = process.env.DATA_DIR;
  process.env.DATA_DIR = dir;

  try {
    const make = (n) =>
      buildOrder({
        customer: { fullName: `Buyer ${n}`, email: `b${n}@example.com`, phone: '+254712345678' },
        delivery: goodDelivery,
        lines: [{ unitPriceKes: 2800, qty: 1, supplierCostUsd: 4.3 }],
      });

    await Promise.all([make(1), make(2), make(3), make(4), make(5)].map((order) => saveOrder(order)));
    const listed = await listOrders();
    assert.equal(listed.length, 5);
    assert.equal(new Set(listed.map((o) => o.number)).size, 5);
  } finally {
    if (previous === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = previous;
    await rm(dir, { recursive: true, force: true });
  }
});

test('every order status has a human label', () => {
  for (const status of ORDER_STATUSES) {
    assert.ok(STATUS_LABELS[status], `${status} is missing a label`);
  }
});
