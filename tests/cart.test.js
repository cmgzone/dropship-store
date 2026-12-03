import test from 'node:test';
import assert from 'node:assert/strict';

import {
  MAX_QTY_PER_LINE,
  addLine,
  cartKey,
  clampQty,
  countItems,
  normalizeLine,
  pricedLines,
  removeLine,
  setLineQty,
} from '../lib/cart.js';
import { getProduct } from '../lib/catalog.js';

test('normalizeLine rejects incomplete or impossible lines', () => {
  assert.equal(normalizeLine(null), null);
  assert.equal(normalizeLine({ slug: 'x', size: 'M', color: 'Bone', qty: 0 }), null);
  assert.equal(normalizeLine({ slug: 'x', size: '', color: 'Bone', qty: 1 }), null);
  assert.deepEqual(normalizeLine({ slug: ' hoodie ', size: 'M', color: 'Bone', qty: 2 }), {
    slug: 'hoodie',
    size: 'M',
    color: 'Bone',
    qty: 2,
  });
});

test('quantity is clamped to the per-line maximum', () => {
  assert.equal(clampQty(0), 1);
  assert.equal(clampQty(-5), 1);
  assert.equal(clampQty(3.4), 3);
  assert.equal(clampQty(999), MAX_QTY_PER_LINE);
});

test('the same variant merges into one line and respects the cap', () => {
  let lines = addLine([], { slug: 'a', size: 'M', color: 'Bone', qty: 2 });
  lines = addLine(lines, { slug: 'a', size: 'M', color: 'Bone', qty: 3 });
  assert.equal(lines.length, 1);
  assert.equal(lines[0].qty, 5);

  lines = addLine(lines, { slug: 'a', size: 'M', color: 'Bone', qty: MAX_QTY_PER_LINE });
  assert.equal(lines[0].qty, MAX_QTY_PER_LINE);

  lines = addLine(lines, { slug: 'a', size: 'L', color: 'Bone', qty: 1 });
  assert.equal(lines.length, 2);
});

test('setLineQty updates and removes, removeLine targets one variant only', () => {
  const base = [
    { slug: 'a', size: 'M', color: 'Bone', qty: 1 },
    { slug: 'a', size: 'L', color: 'Bone', qty: 2 },
  ];

  const updated = setLineQty(base, cartKey(base[0]), 4);
  assert.equal(updated[0].qty, 4);
  assert.equal(updated[1].qty, 2);

  const removed = setLineQty(base, cartKey(base[0]), 0);
  assert.equal(removed.length, 1);
  assert.equal(removed[0].size, 'L');

  assert.equal(removeLine(base, cartKey(base[1])).length, 1);
  assert.equal(countItems(base), 3);
});

test('pricedLines uses catalogue prices and drops unavailable variants', () => {
  const { lines, dropped } = pricedLines(
    [
      { slug: 'oversized-heavyweight-hoodie', size: 'M', color: 'Bone', qty: 2 },
      { slug: 'oversized-heavyweight-hoodie', size: 'XXXL', color: 'Bone', qty: 1 },
      { slug: 'does-not-exist', size: 'M', color: 'Bone', qty: 1 },
    ],
    getProduct,
  );

  assert.equal(lines.length, 1);
  assert.equal(lines[0].unitPriceNgn, 34500);
  assert.equal(lines[0].lineTotalNgn, 69000);
  assert.equal(dropped.length, 2);
  assert.deepEqual(
    dropped.map((item) => item.reason),
    ['variant_unavailable', 'unavailable'],
  );
});

test('a tampered browser price is ignored', () => {
  const { lines } = pricedLines(
    [{ slug: 'heavyweight-cotton-tee', size: 'M', color: 'White', qty: 1, unitPriceNgn: 1 }],
    getProduct,
  );
  assert.equal(lines[0].unitPriceNgn, 16500);
});
