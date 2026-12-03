/**
 * Cart rules. Lines stored in the browser only ever hold
 * { slug, size, color, qty } — prices are always re-derived on the server.
 */

export const MAX_QTY_PER_LINE = 10;

/** Stable identity for a variant so the same size/colour merges into one line. */
export function cartKey(line) {
  return [line?.slug ?? '', line?.size ?? '', line?.color ?? ''].join('::');
}

export function normalizeLine(line) {
  const slug = typeof line?.slug === 'string' ? line.slug.trim() : '';
  const size = typeof line?.size === 'string' ? line.size.trim() : '';
  const color = typeof line?.color === 'string' ? line.color.trim() : '';
  const qty = Math.round(Number(line?.qty));

  if (!slug || !size || !color) return null;
  if (!Number.isFinite(qty) || qty < 1) return null;

  return { slug, size, color, qty: clampQty(qty) };
}

export function clampQty(qty) {
  const n = Math.round(Number(qty));
  if (!Number.isFinite(n)) return 1;
  return Math.min(MAX_QTY_PER_LINE, Math.max(1, n));
}

export function addLine(lines, incoming) {
  const current = Array.isArray(lines) ? lines : [];
  const line = normalizeLine(incoming);
  if (!line) return current;

  const key = cartKey(line);
  const existing = current.find((item) => cartKey(item) === key);

  if (!existing) return [...current, line];

  return current.map((item) =>
    cartKey(item) === key ? { ...item, qty: clampQty(item.qty + line.qty) } : item,
  );
}

export function setLineQty(lines, key, qty) {
  const n = Math.round(Number(qty));
  const current = Array.isArray(lines) ? lines : [];
  if (!Number.isFinite(n) || n < 1) return removeLine(current, key);

  return current.map((item) => (cartKey(item) === key ? { ...item, qty: clampQty(n) } : item));
}

export function removeLine(lines, key) {
  const current = Array.isArray(lines) ? lines : [];
  return current.filter((item) => cartKey(item) !== key);
}

export function countItems(lines) {
  const current = Array.isArray(lines) ? lines : [];
  return current.reduce((sum, item) => sum + clampQty(item.qty), 0);
}

/**
 * Attach catalogue truth to cart lines.
 * `getProduct(slug)` must return a product or undefined.
 * Unknown products and unavailable variants are dropped, so a stale browser
 * cart can never check out a discontinued item or a tampered price.
 */
export function pricedLines(lines, getProduct) {
  const current = Array.isArray(lines) ? lines : [];
  const priced = [];
  const dropped = [];

  for (const raw of current) {
    const line = normalizeLine(raw);
    if (!line) continue;

    const product = getProduct(line.slug);
    if (!product) {
      dropped.push({ ...line, reason: 'unavailable' });
      continue;
    }
    if (!product.sizes.includes(line.size) || !product.colors.some((c) => c.name === line.color)) {
      dropped.push({ ...line, reason: 'variant_unavailable' });
      continue;
    }

    priced.push({
      ...line,
      name: product.name,
      unitPriceNgn: product.priceNgn,
      lineTotalNgn: product.priceNgn * line.qty,
      supplierCostUsd: product.supplier.costUsd,
    });
  }

  return { lines: priced, dropped };
}
