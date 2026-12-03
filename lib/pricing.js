/**
 * Pricing engine for a Nigeria-first Alibaba dropship store.
 *
 * All money is handled in whole naira (integers) to avoid float drift.
 * Every customer-facing price is derived from a supplier unit cost in USD,
 * so a change to the FX rate or import buffer re-prices the whole catalogue.
 */

export const DEFAULT_FX_NGN_PER_USD = 1650;

/** Freight, customs duty, clearing and packaging as a share of unit cost. */
export const IMPORT_BUFFER_RATE = 0.32;

/** Last-mile delivery inside Nigeria, paid to us per parcel. */
export const LOCAL_LAST_MILE_NGN = 1800;

export const FREE_SHIPPING_THRESHOLD_NGN = 75000;
export const STANDARD_SHIPPING_NGN = 3500;
export const PICKUP_NGN = 0;

/** Target multiple over landed cost when a retail price has to be suggested. */
export const DEFAULT_MARKUP_MULTIPLE = 2.6;

/** Read the FX rate from the environment, falling back safely. */
export function getFxRate(raw = process.env.FX_NGN_PER_USD) {
  const rate = Number(raw);
  if (!Number.isFinite(rate) || rate < 100 || rate > 100000) {
    return DEFAULT_FX_NGN_PER_USD;
  }
  return Math.round(rate);
}

/** Round a naira amount to a tidy shelf price (nearest 100 by default). */
export function roundPrice(naira, step = 100) {
  const safeStep = Number(step) > 0 ? Number(step) : 100;
  return Math.round(Number(naira) / safeStep) * safeStep;
}

/**
 * What one unit actually costs us to get to a Nigerian customer's door:
 * supplier cost (converted) + import buffer + local last mile.
 */
export function landedUnitCostNgn(costUsd, options = {}) {
  const fxRate = options.fxRate ?? getFxRate();
  const bufferRate = options.bufferRate ?? IMPORT_BUFFER_RATE;
  const lastMileNgn = options.lastMileNgn ?? LOCAL_LAST_MILE_NGN;
  const usd = Number(costUsd);

  if (!Number.isFinite(usd) || usd < 0) {
    throw new RangeError(`Invalid supplier cost: ${costUsd}`);
  }

  return Math.round(usd * fxRate * (1 + bufferRate)) + Math.round(lastMileNgn);
}

/** Retail price that hits a target multiple over landed cost. */
export function suggestedRetailNgn(costUsd, options = {}) {
  const markup = options.markup ?? DEFAULT_MARKUP_MULTIPLE;
  return roundPrice(landedUnitCostNgn(costUsd, options) * markup, 500);
}

/** Margin picture for one product at its current shelf price. */
export function productEconomics(product, options = {}) {
  const fxRate = options.fxRate ?? getFxRate();
  const landedCostNgn = landedUnitCostNgn(product.supplier?.costUsd, { ...options, fxRate });
  const priceNgn = Math.round(product.priceNgn);
  const marginNgn = priceNgn - landedCostNgn;
  const marginPct = priceNgn > 0 ? (marginNgn / priceNgn) * 100 : 0;

  return {
    fxRate,
    landedCostNgn,
    marginNgn,
    marginPct,
    suggestedPriceNgn: suggestedRetailNgn(product.supplier?.costUsd, { ...options, fxRate }),
    healthy: marginPct >= 25,
  };
}

/** Shipping charge for a basket subtotal. */
export function shippingForSubtotal(subtotalNgn, method = 'delivery') {
  if (method === 'pickup') {
    return { method, label: 'Studio pickup — Lekki, Lagos', amountNgn: PICKUP_NGN, free: true };
  }

  const subtotal = Number(subtotalNgn);
  if (!Number.isFinite(subtotal) || subtotal <= 0) {
    return { method: 'delivery', label: 'Nationwide delivery', amountNgn: 0, free: false };
  }

  if (subtotal >= FREE_SHIPPING_THRESHOLD_NGN) {
    return { method: 'delivery', label: 'Nationwide delivery (free)', amountNgn: 0, free: true };
  }

  return { method: 'delivery', label: 'Nationwide delivery', amountNgn: STANDARD_SHIPPING_NGN, free: false };
}

/**
 * Authoritative basket totals.
 * `lines` must already carry `unitPriceNgn` recalculated from the catalogue,
 * never a price supplied by the browser.
 */
export function basketTotals(lines, method = 'delivery') {
  const safeLines = Array.isArray(lines) ? lines : [];
  const subtotalNgn = safeLines.reduce((sum, line) => {
    return sum + Math.round(line.unitPriceNgn) * Math.max(1, Math.round(line.qty));
  }, 0);
  const shipping = shippingForSubtotal(subtotalNgn, method);

  return {
    itemCount: safeLines.reduce((sum, line) => sum + Math.max(1, Math.round(line.qty)), 0),
    subtotalNgn,
    shippingNgn: shipping.amountNgn,
    shippingLabel: shipping.label,
    totalNgn: subtotalNgn + shipping.amountNgn,
    freeShippingGapNgn: Math.max(0, FREE_SHIPPING_THRESHOLD_NGN - subtotalNgn),
  };
}

/** Estimated sourcing cost + gross margin for a full order. */
export function sourcingEconomics(items, options = {}) {
  const safeItems = Array.isArray(items) ? items : [];
  const estimatedCostNgn = safeItems.reduce((sum, item) => {
    const unit = landedUnitCostNgn(item.supplierCostUsd, options);
    return sum + unit * Math.max(1, Math.round(item.qty));
  }, 0);
  const revenueNgn = safeItems.reduce(
    (sum, item) => sum + Math.round(item.unitPriceNgn) * Math.max(1, Math.round(item.qty)),
    0,
  );

  return {
    estimatedCostNgn,
    revenueNgn,
    grossMarginNgn: revenueNgn - estimatedCostNgn,
    grossMarginPct: revenueNgn > 0 ? ((revenueNgn - estimatedCostNgn) / revenueNgn) * 100 : 0,
  };
}
