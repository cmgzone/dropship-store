export const SITE = {
  name: 'Threadline',
  legalName: 'Threadline Apparel Ltd',
  tagline: 'Heavyweight basics, honestly priced.',
  description:
    'Threadline is a Lagos-based clothing label selling heavyweight tees, hoodies, linen and denim sets. We source directly from vetted Alibaba manufacturers and deliver across Nigeria in 10–18 days.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://threadline.ng').replace(/\/$/, ''),
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'hello@threadline.ng',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2348012345678',
  city: 'Lekki Phase 1, Lagos',
  deliveryWindow: '10–18 days',
  freeShippingNote: 'Free delivery in Lagos over ₦75,000',
  bank: {
    accountName: process.env.NEXT_PUBLIC_BANK_ACCOUNT_NAME || 'Threadline Apparel',
    bankName: process.env.NEXT_PUBLIC_BANK_NAME || 'GTBank',
    accountNumber: process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER || '0123456789',
  },
};

export function currentYear() {
  return new Date().getFullYear();
}

export function whatsappLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsapp}?text=${text}`;
}
