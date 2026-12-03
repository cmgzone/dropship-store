import test from 'node:test';
import assert from 'node:assert/strict';

import {
  allProducts,
  allSizes,
  categories,
  featuredProducts,
  filterProducts,
  getProduct,
  newArrivals,
  relatedProducts,
} from '../lib/catalog.js';

test('catalogue slugs are unique and resolve', () => {
  const slugs = allProducts().map((product) => product.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) {
    assert.ok(getProduct(slug), `${slug} does not resolve`);
  }
  assert.equal(getProduct('not-a-product'), undefined);
});

test('every product is sellable: price, variants, stock copy, supplier cost', () => {
  for (const product of allProducts()) {
    assert.ok(product.name.length > 3, `${product.slug} needs a name`);
    assert.ok(product.description.length > 40, `${product.slug} needs a real description`);
    assert.ok(product.priceNgn > 0, `${product.slug} needs a price`);
    assert.ok(product.sizes.length > 0, `${product.slug} needs sizes`);
    assert.ok(product.colors.length > 0, `${product.slug} needs colours`);
    assert.ok(product.features.length >= 3, `${product.slug} needs at least 3 feature bullets`);
    assert.equal(product.supplier.platform, 'Alibaba', `${product.slug} must record its platform`);
    assert.ok(product.supplier.costUsd > 0, `${product.slug} needs a supplier cost`);
    assert.ok(
      product.supplier.leadTimeDays[1] >= product.supplier.leadTimeDays[0],
      `${product.slug} lead time is inverted`,
    );
    assert.ok(product.art?.silhouette, `${product.slug} needs artwork`);
  }
});

test('catalogue has at least 12 SKUs across 6 categories', () => {
  assert.ok(allProducts().length >= 12);
  assert.ok(categories().length >= 6);
});

test('featured and new-arrival collections are non-empty and bounded', () => {
  assert.ok(featuredProducts(6).length > 0);
  assert.ok(featuredProducts(6).length <= 6);
  assert.ok(newArrivals(4).length > 0);
  assert.ok(newArrivals(4).length <= 4);
});

test('related products never include the product itself', () => {
  const product = allProducts()[0];
  const related = relatedProducts(product, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((candidate) => candidate.slug !== product.slug));
});

test('shop filters narrow correctly', () => {
  const dresses = filterProducts({ category: 'Dresses' });
  assert.ok(dresses.length > 0);
  assert.ok(dresses.every((product) => product.category === 'Dresses'));

  const sizeL = filterProducts({ size: 'L' });
  assert.ok(sizeL.length > 0);
  assert.ok(sizeL.every((product) => product.sizes.includes('L')));

  const cheap = filterProducts({ maxPrice: 20000 });
  assert.ok(cheap.every((product) => product.priceNgn <= 20000));

  const search = filterProducts({ search: 'linen' });
  assert.ok(search.length >= 2);
  assert.ok(search.every((product) => /linen/i.test(JSON.stringify(product))));

  assert.equal(filterProducts({ category: 'Spacesuits' }).length, 0);
});

test('sorting is applied', () => {
  const ascending = filterProducts({ sort: 'price-asc' });
  const descending = filterProducts({ sort: 'price-desc' });

  for (let i = 1; i < ascending.length; i += 1) {
    assert.ok(ascending[i - 1].priceNgn <= ascending[i].priceNgn);
  }
  for (let i = 1; i < descending.length; i += 1) {
    assert.ok(descending[i - 1].priceNgn >= descending[i].priceNgn);
  }
});

test('size list is ordered and derived from the catalogue', () => {
  const sizes = allSizes();
  assert.ok(sizes.includes('S'));
  assert.ok(sizes.includes('32'));
  assert.equal(sizes.indexOf('S') < sizes.indexOf('M'), true);
});
