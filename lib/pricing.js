/**
 * Pricing engine for a Mombasa-first Alibaba dropship store.
 *
 * All money is handled in whole Kenyan shillings (integers) to avoid float
 * drift. Every customer-facing price is derived from a supplier unit cost in
 * USD, so a change to the FX rate or import buffer re-prices the catalogue.
 */

export const DEFAULT_FX_KES_PER_USD = 130;

/** Freight, duty, VAT, clearing and packaging as a share of unit cost. */
export const IMPORT_BUFFER_RATE = 0.4;

/** Last-mile delivery inside Mombasa, paid to us per parcel. */
export const LOCAL_LAST_MILE_KES = 300;

export const FREE_SHIPPING_THRESHOLD_KES = 6000;
export const STANDARD_SHIPPING_KES = 300;
export const PICKUP_KES = 0;

/** Target multiple over landed cost when a retail price has to be suggested. */
export const DEFAULT_MARKUP_MULTIPLE = 2.6;

/** Read the FX rate from the environment, falling back safely. */
export function getFxRate(raw = process.env.FX_KES_PER_USD) {
  const rate = Number(raw);
  if (!Number.isFinite(rate) || rate < 10 || rate > 10000) {
    return DEFAULT_FX_KES_PER_USD;
  }
  return Math.round(rate);
}

/** Round a shilling amount to a tidy shelf price (nearest 50 by default). */
export function roundPrice(shillings, step = 50) {
  const safeStep = Number(step) > 0 ? Number(step) : 50;
  return Math.round(Number(shillings) / safeStep) * safeStep;
}

/**
 * What one unit actually costs us to get to a Kenyan customer's door:
 * supplier cost (converted) + import buffer + local last mile.
 */
export function landedUnitCostKes(costUsd, options = {}) {
  const fxRate = options.fxRate ?? getFxRate();
  const bufferRate = options.bufferRate ?? IMPORT_BUFFER_RATE;
  const lastMileKes = options.lastMileKes ?? LOCAL_LAST_MILE_KES;
  const usd = Number(costUsd);

  if (!Number.isFinite(usd) || usd < 0) {
    throw new RangeError(`Invalid supplier cost: ${costUsd}`);
  }

  return Math.round(usd * fxRate * (1 + bufferRate)) + Math.round(lastMileKes);
}

/** Retail price that hits a target multiple over landed cost. */
export function suggestedRetailKes(costUsd, options = {}) {
  const markup = options.markup ?? DEFAULT_MARKUP_MULTIPLE;
  return roundPrice(landedUnitCostKes(costUsd, options) * markup, 50);
}

/** Margin picture for one product at its current shelf price. */
export function productEconomics(product, options = {}) {
  const fxRate = options.fxRate ?? getFxRate();
  const landedCostKes = landedUnitCostKes(product.supplier?.costUsd, { ...options, fxRate });
  const priceKes = Math.round(product.priceKes);
  const marginKes = priceKes - landedCostKes;
  const marginPct = priceKes > 0 ? (marginKes / priceKes) * 100 : 0;

  return {
    fxRate,
    landedCostKes,
    marginKes,
    marginPct,
    suggestedPriceKes: suggestedRetailKes(product.supplier?.costUsd, { ...options, fxRate }),
    healthy: marginPct >= 25,
  };
}

/** Shipping charge for a basket subtotal. */
export function shippingForSubtotal(subtotalKes, method = 'delivery') {
  if (method === 'pickup') {
    return { method, label: 'Studio pickup — Nyali, Mombasa', amountKes: PICKUP_KES, free: true };
  }

  const subtotal = Number(subtotalKes);
  if (!Number.isFinite(subtotal) || subtotal <= 0) {
    return { method: 'delivery', label: 'Countrywide delivery', amountKes: 0, free: false };
  }

  if (subtotal >= FREE_SHIPPING_THRESHOLD_KES) {
    return { method: 'delivery', label: 'Countrywide delivery (free)', amountKes: 0, free: true };
  }

  return { method: 'delivery', label: 'Countrywide delivery', amountKes: STANDARD_SHIPPING_KES, free: false };
}

/**
 * Authoritative basket totals.
 * `lines` must already carry `unitPriceKes` recalculated from the catalogue,
 * never a price supplied by the browser.
 */
export function basketTotals(lines, method = 'delivery') {
  const safeLines = Array.isArray(lines) ? lines : [];
  const subtotalKes = safeLines.reduce((sum, line) => {
    return sum + Math.round(line.unitPriceKes) * Math.max(1, Math.round(line.qty));
  }, 0);
  const shipping = shippingForSubtotal(subtotalKes, method);

  return {
    itemCount: safeLines.reduce((sum, line) => sum + Math.max(1, Math.round(line.qty)), 0),
    subtotalKes,
    shippingKes: shipping.amountKes,
    shippingLabel: shipping.label,
    totalKes: subtotalKes + shipping.amountKes,
    freeShippingGapKes: Math.max(0, FREE_SHIPPING_THRESHOLD_KES - subtotalKes),
  };
}

/** Estimated sourcing cost + gross margin for a full order. */
export function sourcingEconomics(items, options = {}) {
  const safeItems = Array.isArray(items) ? items : [];
  const estimatedCostKes = safeItems.reduce((sum, item) => {
    const unit = landedUnitCostKes(item.supplierCostUsd, options);
    return sum + unit * Math.max(1, Math.round(item.qty));
  }, 0);
  const revenueKes = safeItems.reduce(
    (sum, item) => sum + Math.round(item.unitPriceKes) * Math.max(1, Math.round(item.qty)),
    0,
  );

  return {
    estimatedCostKes,
    revenueKes,
    grossMarginKes: revenueKes - estimatedCostKes,
    grossMarginPct: revenueKes > 0 ? ((revenueKes - estimatedCostKes) / revenueKes) * 100 : 0,
  };
}
