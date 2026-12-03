import Link from 'next/link';

import { SITE, whatsappLink } from '@/lib/site';

export const metadata = {
  title: 'Shipping & delivery',
  description:
    'How Threadline ships across Kenya: timelines, delivery fees, free Mombasa delivery over KSh 6,000, and studio pickup in Nyali.',
  alternates: { canonical: '/shipping' },
};

export default function ShippingPage() {
  return (
    <div className="wrap">
      <article className="prose">
        <h1>Shipping &amp; delivery</h1>
        <p>
          Everything on Threadline is made to order and shipped from our supplier&apos;s factory to
          our Mombasa studio, then to you. That is why we quote a window instead of a next-day promise
          — and why the price is what it is.
        </p>

        <h2>How long it takes</h2>
        <ul>
          <li>Production at source: 5–10 working days.</li>
          <li>Freight and customs clearance into Mombasa: 4–7 working days.</li>
          <li>
            Last mile inside Mombasa: 1–2 working days. Other states: 2–4 working days by courier.
          </li>
        </ul>
        <p>
          In practice that lands most orders in <strong>{SITE.deliveryWindow}</strong> from the day
          your payment clears. If a supplier slips, we tell you the new date instead of going quiet.
        </p>

        <h2>What delivery costs</h2>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>Cost</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mombasa delivery</td>
              <td>KSh 300</td>
              <td>Free on orders of KSh 6,000 and above.</td>
            </tr>
            <tr>
              <td>Outside Mombasa</td>
              <td>KSh 300</td>
              <td>Courier to your city; we add a surcharge only for remote areas and tell you first.</td>
            </tr>
            <tr>
              <td>Studio pickup</td>
              <td>Free</td>
              <td>
                {SITE.city}. We message you when the parcel is bagged and ready.
              </td>
            </tr>
          </tbody>
        </table>

        <h2>Tracking</h2>
        <p>
          Every order gets a reference like <span className="mono">THR-260114-8KQ4M</span>. You can
          look it up on the <Link href="/track">track order</Link> page at any time, or ask us on{' '}
          <a href={whatsappLink('Hi Threadline, can I get an update on my order?')}>WhatsApp</a>.
        </p>

        <h2>Address changes</h2>
        <p>
          Message us before the order moves to <strong>shipped</strong> and we will change the
          address at no cost. After dispatch, a re-route is charged at the courier&apos;s rate.
        </p>

        <h2>Failed deliveries</h2>
        <p>
          If nobody is reachable at the address after two attempts, the parcel returns to our
          studio and we hold it for 14 days. Re-delivery is charged at the standard rate.
        </p>

        <p className="small muted">
          Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </article>
    </div>
  );
}
