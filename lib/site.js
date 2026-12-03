export const SITE = {
  name: 'Threadline',
  legalName: 'Threadline Apparel Ltd',
  tagline: 'Heavyweight basics, honestly priced.',
  description:
    'Threadline is a Mombasa-based clothing label selling heavyweight tees, hoodies, linen and denim sets. We source directly from vetted Alibaba manufacturers and deliver across Kenya in 10–18 days.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://dropship.pikpam.com').replace(/\/$/, ''),
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'sales@pikpam.com',
  whatsapp:
    process.env.NEXT_PUBLIC_WHATSAPP ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    '254707041808',
  city: 'Nyali, Mombasa',
  deliveryWindow: '10–18 days',
  freeShippingNote: 'Free delivery in Mombasa over KSh 6,000',
  mpesa: {
    paybill: String(process.env.MPESA_PAYBILL_NUMBER ?? '').trim(),
    till: String(process.env.MPESA_TILL_NUMBER ?? '').trim(),
    sendMoney: String(process.env.MPESA_SEND_MONEY ?? '254707041808').trim(),
    accountName: process.env.MPESA_ACCOUNT_NAME || 'Threadline Apparel',
  },
};

export function currentYear() {
  return new Date().getFullYear();
}

export function whatsappLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsapp}?text=${text}`;
}
