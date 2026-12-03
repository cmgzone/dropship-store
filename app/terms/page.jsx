import { SITE } from '@/lib/site';

export const metadata = {
  title: 'Terms of sale',
  description:
    'The terms that apply when you buy from Threadline: pricing, payment by bank transfer, delivery windows, exchanges and liability.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="wrap">
      <article className="prose">
        <h1>Terms of sale</h1>
        <p>
          By placing an order on this site you agree to the terms below. They are short because the
          arrangement is simple: you order, you transfer, we make and deliver.
        </p>

        <h2>1. Who you are buying from</h2>
        <p>
          {SITE.legalName}, {SITE.city}, Nigeria. Reach us at{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>

        <h2>2. Prices</h2>
        <ul>
          <li>All prices are in Nigerian naira and include our margin, not VAT.</li>
          <li>
            Delivery is added at checkout: ₦3,500 nationwide, free in Lagos on orders of ₦75,000 and
            above, free for studio pickup.
          </li>
          <li>
            If we list a price in error and you have not yet paid, we cancel the order and tell you
            rather than silently changing the amount.
          </li>
        </ul>

        <h2>3. Payment</h2>
        <p>
          Payment is by bank transfer to the account shown at checkout and on your confirmation page.
          Use your order number as the narration. An order stays in <em>pending payment</em> until
          the transfer clears; we may release stock if it is unpaid after 72 hours.
        </p>

        <h2>4. Made-to-order items</h2>
        <p>
          Most pieces are produced after you order. That is why the delivery window is{' '}
          {SITE.deliveryWindow} rather than same-week. Where a supplier cannot deliver, we offer a
          full refund or a substitute of equal value — your choice.
        </p>

        <h2>5. Delivery</h2>
        <p>
          We deliver to the address you give us. Check it — we cannot refund a parcel sent to a wrong
          address supplied by you. Risk passes to you on delivery.
        </p>

        <h2>6. Exchanges and refunds</h2>
        <p>
          See the <a href="/returns">returns policy</a>. In short: seven days, unworn, tags on. Faults
          are always on us.
        </p>

        <h2>7. Sizing</h2>
        <p>
          Measurements are listed per product. Sizes run true to Nigerian retail sizing unless the
          product says otherwise. Ask us before ordering if you are between sizes.
        </p>

        <h2>8. Liability</h2>
        <p>
          Our liability for any order is limited to what you paid for it. We are not liable for
          indirect losses such as lost time or missed events.
        </p>

        <h2>9. Changes</h2>
        <p>
          We may update these terms; the version in force is the one on this page when you order.
        </p>
      </article>
    </div>
  );
}
