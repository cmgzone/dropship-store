'use server';

import { getProduct } from '@/lib/catalog';
import { buildOrder, saveOrder, validateCheckout } from '@/lib/orders';

/**
 * Place an order. Prices, shipping and totals are recomputed here from the
 * catalogue — the browser only ever sends slugs, variants and quantities.
 */
export async function placeOrder(payload) {
  const result = validateCheckout(payload, getProduct);

  if (!result.ok) {
    return { ok: false, errors: result.errors, message: 'Some details need fixing.' };
  }

  try {
    const order = buildOrder({
      customer: result.customer,
      delivery: result.delivery,
      lines: result.lines,
    });
    const saved = await saveOrder(order);

    return {
      ok: true,
      number: saved.number,
      totalKes: saved.totals.totalKes,
    };
  } catch (error) {
    console.error('placeOrder failed', error);
    return {
      ok: false,
      errors: {},
      message:
        'We could not save your order just now. Nothing has been charged — please try again or message us on WhatsApp.',
    };
  }
}
