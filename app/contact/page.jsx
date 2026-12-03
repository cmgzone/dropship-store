import Link from 'next/link';

import { SITE, whatsappLink } from '@/lib/site';

export const metadata = {
  title: 'Contact us',
  description:
    'Reach Threadline: WhatsApp, email and studio pickup details for orders, sizing questions and returns.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="wrap">
      <article className="prose">
        <h1>Contact us</h1>
        <p>
          Fastest route is WhatsApp — we answer between 9am and 7pm, Monday to Saturday. If you are
          writing about an order, include the reference (for example{' '}
          <span className="mono">THR-260114-8KQ4M</span>) and we can move much faster.
        </p>

        <h2>Direct lines</h2>
        <ul>
          <li>
            WhatsApp: <a href={whatsappLink('Hi Threadline, I have a question.')}>message us</a>
          </li>
          <li>
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </li>
          <li>Studio pickup: {SITE.city} — by appointment, free of charge.</li>
        </ul>

        <h2>What we can help with</h2>
        <ul>
          <li>Sizing advice — send your height and usual size and we will tell you what to pick.</li>
          <li>Payment confirmation after a bank transfer.</li>
          <li>Delivery updates and address changes.</li>
          <li>Exchanges and returns — see the <Link href="/returns">returns policy</Link> first.</li>
          <li>Bulk and corporate orders of 10 pieces or more.</li>
        </ul>

        <h2>Response times</h2>
        <p>
          WhatsApp: usually under an hour during business hours. Email: within one working day. If a
          transfer is pending, we confirm it the same day we see it in the account.
        </p>

        <h2>Order status</h2>
        <p>
          You do not need to ask — use the <Link href="/track">track order</Link> page with your
          reference to see the current status.
        </p>
      </article>
    </div>
  );
}
