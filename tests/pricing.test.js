import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_FX_NGN_PER_USD,
  FREE_SHIPPING_THRESHOLD_NGN,
  STANDARD_SHIPPING_NGN,
  basketTotals,
  getFxRate,
  landedUnitCostNgn,
  productEconomics,
  roundPrice,
  shippingForSubtotal,
  sourcingEconomics,
  suggestedRetailNgn,
} from '../lib/pricing.js';
import { products } from '../lib/catalog.js';

test('FX rate falls back to the documented default for junk input', () => {
  assert.equal(getFxRate(undefined), DEFAULT_FX_NGN_PER_USD);
  assert.equal(getFxRate(''), DEFAULT_FX_NGN_PER_USD);
  assert.equal(getFxRate('abc'), DEFAULT_FX_NGN_PER_USD);
  assert.equal(getFxRate('0'), DEFAULT_FX_NGN_PER_USD);
  assert.equal(getFxRate('1700'), 1700);
});

test('landed unit cost adds import buffer and last-mile delivery', () => {
  // $10 * 1000 * 1.32 = 13,200 + 1,800 last mile
  assert.equal(
    landedUnitCostNgn(10, { fxRate: 1000, bufferRate: 0.32, lastMileNgn: 1800 }),
    15000,
  );
  assert.equal(landedUnitCostNgn(0, { fxRate: 1000, lastMileNgn: 0 }), 0);
  assert.throws(() => landedUnitCostNgn(-1), RangeError);
  assert.throws(() => landedUnitCostNgn('free'), RangeError);
});

test('suggested retail price rounds to a tidy 500', () => {
  const price = suggestedRetailNgn(7.62, { fxRate: 1600, markup: 2.2 });
  assert.equal(price % 500, 0);
  assert.equal(roundPrice(32499, 500), 32500);
  assert.equal(roundPrice(0, 500), 0);
});

test('every catalogue product holds at least a 25% margin at the default FX rate', () => {
  for (const product of products) {
    const economics = productEconomics(product);
    assert.ok(
      economics.marginNgn > 0,
      `${product.slug} sells below landed cost (₦${economics.marginNgn})`,
    );
    assert.ok(
      economics.healthy,
      `${product.slug} margin is ${economics.marginPct.toFixed(1)}%, below the 25% floor`,
    );
    assert.ok(product.priceNgn < product.compareAtNgn, `${product.slug} compare-at price is invalid`);
  }
});

test('shipping is free at or above the threshold and charged below it', () => {
  assert.equal(shippingForSubtotal(FREE_SHIPPING_THRESHOLD_NGN - 1).amountNgn, STANDARD_SHIPPING_NGN);
  assert.equal(shippingForSubtotal(FREE_SHIPPING_THRESHOLD_NGN).amountNgn, 0);
  assert.equal(shippingForSubtotal(FREE_SHIPPING_THRESHOLD_NGN).free, true);
  assert.equal(shippingForSubtotal(0).amountNgn, 0);
  assert.equal(shippingForSubtotal(12000, 'pickup').amountNgn, 0);
  assert.equal(shippingForSubtotal(12000, 'pickup').free, true);
});

test('basket totals are derived from unit price and quantity', () => {
  const lines = [
    { unitPriceNgn: 34500, qty: 2 },
    { unitPriceNgn: 16500, qty: 1 },
  ];
  const totals = basketTotals(lines, 'delivery');

  assert.equal(totals.subtotalNgn, 85500);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.shippingNgn, 0, 'free shipping should apply above the threshold');
  assert.equal(totals.totalNgn, 85500);
  assert.equal(totals.freeShippingGapNgn, 0);
});

test('empty basket has zero totals and no crash', () => {
  const totals = basketTotals(undefined);
  assert.deepEqual(
    {
      itemCount: totals.itemCount,
      subtotalNgn: totals.subtotalNgn,
      shippingNgn: totals.shippingNgn,
      totalNgn: totals.totalNgn,
    },
    { itemCount: 0, subtotalNgn: 0, shippingNgn: 0, totalNgn: 0 },
  );
});

test('sourcing economics reports cost, revenue and gross margin', () => {
  const items = [
    { supplierCostUsd: 10, unitPriceNgn: 30000, qty: 2 },
  ];
  const economics = sourcingEconomics(items, { ...{ fxRate: 1000 }, bufferRate: 0.32, lastMileNgn: 0 });

  assert.equal(economics.estimatedCostNgn, 26400);
  assert.equal(economics.revenueNgn, 60000);
  assert.equal(economics.grossMarginNgn, 33600);
  assert.equal(Math.round(economics.grossMarginPct), 56);
});
