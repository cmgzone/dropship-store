/** Kenyan counties used by the checkout address form. */
export const KENYAN_COUNTIES = [
  'Baringo','Bomet','Bungoma','Busia','Elgeyo–Marakwet','Embu','Garissa','Homa Bay','Isiolo',
  'Kajiado','Kakamega','Kericho','Kiambu','Kilifi','Kirinyaga','Kisii','Kisumu','Kitui','Kwale',
  'Laikipia','Lamu','Machakos','Makueni','Mandera','Marsabit','Meru','Migori','Mombasa',
  'Murang’a','Nairobi','Nakuru','Nandi','Narok','Nyamira','Nyandarua','Nyeri','Samburu','Siaya',
  'Taita–Taveta','Tana River','Tharaka–Nithi','Trans Nzoia','Turkana','Uasin Gishu','Vihiga',
  'Wajir','West Pokot',
];

/** Counties we treat as local for Mombasa last-mile delivery. */
export const COAST_COUNTIES = ['Mombasa', 'Kwale', 'Kilifi', 'Lamu', 'Tana River', 'Taita–Taveta'];

/**
 * Accepts 0712345678, 712345678, +254712345678, 254 712 345 678, 0112345678
 * and returns +254712345678, or null when it is not a Kenyan mobile.
 */
export function normalizePhone(raw) {
  const digits = String(raw ?? '').replace(/[^\d+]/g, '');
  let local = digits.replace(/^\+/, '');

  if (local.startsWith('254')) local = local.slice(3);
  if (local.startsWith('0')) local = local.slice(1);

  if (!/^[71]\d{8}$/.test(local)) return null;
  return `+254${local}`;
}

export function isKenyanCounty(value) {
  return KENYAN_COUNTIES.includes(String(value ?? '').trim());
}

/** Normalise to MSISDN form (2547XXXXXXXX) for M-Pesa paybill / STK use. */
export function toMsisdn(raw) {
  const phone = normalizePhone(raw);
  return phone ? phone.slice(1) : null;
}
