const naira = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

/** ₦34,500 */
export function formatNgn(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '₦0';
  return naira.format(Math.round(value)).replace(/\u00a0/g, ' ');
}

export function formatUsd(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '$0.00';
  return `$${value.toFixed(2)}`;
}

export function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatPercent(value, digits = 0) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '0%';
  return `${n.toFixed(digits)}%`;
}

/** Delivery window copy, e.g. "7–12 working days". */
export function formatDeliveryWindow(range) {
  if (!Array.isArray(range) || range.length !== 2) return '10–18 working days';
  return `${range[0]}–${range[1]} working days`;
}
