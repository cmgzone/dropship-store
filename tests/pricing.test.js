import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_FX_KES_PER_USD,
  FREE_SHIPPING_THRESHOLD_KES,
  STANDARD_SHIPPING_KES,
  basketTotals,
  getFxRate,
  landedUnitCostKes,
  productEconomics,
  roundPrice,
  shippingForSubtotal,
  sourcingEconomics,
  suggestedRetailKes,
} from '../lib/pricing.js';
import { products } from '../lib/catalog.js';

test('FX rate falls back to the documented default for junk input', () => {
  assert.equal(getFxRate(undefined), DEFAULT_FX_KES_PER_USD);
  assert.equal(getFxRate(''), DEFAULT_FX_KES_PER_USD);
  assert.equal(getFxRate('abc'), DEFAULT_FX_KES_PER_USD);
  assert.equal(getFxRate('0'), DEFAULT_FX_KES_PER_USD);
  assert.equal(getFxRate('1700'), 1700);
});

test('landed unit cost adds import buffer and last-mile delivery', () => {
  // $10 * 1000 * 1.32 = 13,200 + 1,800 last mile
  assert.equal(
    landedUnitCostKes(10, { fxRate: 1000, bufferRate: 0.32, lastMileKes: 1800 }),
    15000,
  );
  assert.equal(landedUnitCostKes(0, { fxRate: 1000, lastMileKes: 0 }), 0);
  assert.throws(() => landedUnitCostKes(-1), RangeError);
  assert.throws(() => landedUnitCostKes('free'), RangeError);
});

test('suggested retail price rounds to a tidy 50', () => {
  const price = suggestedRetailKes(7.62, { fxRate: 1600, markup: 2.2 });
  assert.equal(price % 50, 0);
  assert.equal(roundPrice(32499, 500), 32500);
  assert.equal(roundPrice(0, 500), 0);
});

test('every catalogue product holds at least a 25% margin at the default FX rate', () => {
  for (const product of products) {
    const economics = productEconomics(product);
    assert.ok(
      economics.marginKes > 0,
      `${product.slug} sells below landed cost (KSh ${economics.marginKes})`,
    );
    assert.ok(
      economics.healthy,
      `${product.slug} margin is ${economics.marginPct.toFixed(1)}%, below the 25% floor`,
    );
    assert.ok(product.priceKes < product.compareAtKes, `${product.slug} compare-at price is invalid`);
  }
});

test('shipping is free at or above the threshold and charged below it', () => {
  assert.equal(shippingForSubtotal(FREE_SHIPPING_THRESHOLD_KES - 1).amountKes, STANDARD_SHIPPING_KES);
  assert.equal(shippingForSubtotal(FREE_SHIPPING_THRESHOLD_KES).amountKes, 0);
  assert.equal(shippingForSubtotal(FREE_SHIPPING_THRESHOLD_KES).free, true);
  assert.equal(shippingForSubtotal(0).amountKes, 0);
  assert.equal(shippingForSubtotal(12000, 'pickup').amountKes, 0);
  assert.equal(shippingForSubtotal(12000, 'pickup').free, true);
});

test('basket totals are derived from unit price and quantity', () => {
  const lines = [
    { unitPriceKes: 34500, qty: 2 },
    { unitPriceKes: 16500, qty: 1 },
  ];
  const totals = basketTotals(lines, 'delivery');

  assert.equal(totals.subtotalKes, 85500);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.shippingKes, 0, 'free shipping should apply above the threshold');
  assert.equal(totals.totalKes, 85500);
  assert.equal(totals.freeShippingGapKes, 0);
});

test('empty basket has zero totals and no crash', () => {
  const totals = basketTotals(undefined);
  assert.deepEqual(
    {
      itemCount: totals.itemCount,
      subtotalKes: totals.subtotalKes,
      shippingKes: totals.shippingKes,
      totalKes: totals.totalKes,
    },
    { itemCount: 0, subtotalKes: 0, shippingKes: 0, totalKes: 0 },
  );
});

test('sourcing economics reports cost, revenue and gross margin', () => {
  const items = [
    { supplierCostUsd: 10, unitPriceKes: 30000, qty: 2 },
  ];
  const economics = sourcingEconomics(items, { ...{ fxRate: 1000 }, bufferRate: 0.32, lastMileKes: 0 });

  assert.equal(economics.estimatedCostKes, 26400);
  assert.equal(economics.revenueKes, 60000);
  assert.equal(economics.grossMarginKes, 33600);
  assert.equal(Math.round(economics.grossMarginPct), 56);
});
