/** Nigerian states (plus FCT) used by the checkout address form. */
export const NIGERIAN_STATES = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'FCT — Abuja',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];

/**
 * Accepts 08031234567, 8031234567, +2348031234567, 234 803 123 4567
 * and returns +2348031234567, or null when it is not a Nigerian mobile.
 */
export function normalizePhone(raw) {
  const digits = String(raw ?? '').replace(/[^\d+]/g, '');
  let local = digits.replace(/^\+/, '');

  if (local.startsWith('234')) local = local.slice(3);
  if (local.startsWith('0')) local = local.slice(1);

  if (!/^[789]\d{9}$/.test(local)) return null;
  return `+234${local}`;
}

export function isNigerianState(value) {
  return NIGERIAN_STATES.includes(String(value ?? '').trim());
}
