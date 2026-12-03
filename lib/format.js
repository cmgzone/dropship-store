const shilling = new Intl.NumberFormat('en-KE', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 0,
});

/** KSh 34,500 */
export function formatKes(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return 'KSh 0';
  return shilling.format(Math.round(value)).replace(/\u00a0/g, ' ');
}

export function formatUsd(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '$0.00';
  return `$${value.toFixed(2)}`;
}

export function formatDate(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-KE', {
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

/** Delivery window copy, e.g. "10–18 working days". */
export function formatDeliveryWindow(range) {
  if (!Array.isArray(range) || range.length !== 2) return '10–18 working days';
  return `${range[0]}–${range[1]} working days`;
}
