import Link from 'next/link';

import { SITE, whatsappLink } from '@/lib/site';

export const metadata = {
  title: 'Returns & exchanges',
  description:
    'Threadline returns and size exchanges: 7 days to swap an unworn piece, what we cannot accept, and how to start a return.',
  alternates: { canonical: '/returns' },
};

export default function ReturnsPage() {
  return (
    <div className="wrap">
      <article className="prose">
        <h1>Returns &amp; exchanges</h1>
        <p>
          Fit is the whole point of buying clothes online, so we keep this simple: if it does not
          fit, swap it. You have seven days from delivery.
        </p>

        <h2>The seven-day rule</h2>
        <ul>
          <li>Tell us within 7 days of delivery that you want a different size.</li>
          <li>The piece must be unworn, unwashed and still have its tags.</li>
          <li>
            Send it back to our studio in {SITE.city}, or drop it off at pickup if that is easier.
          </li>
          <li>
            Exchange shipping inside Mombasa is on us. Outside Mombasa, you cover the return leg and we
            cover the new delivery.
          </li>
        </ul>

        <h2>What we cannot take back</h2>
        <ul>
          <li>Pieces that have been worn, washed, altered or smell of perfume or smoke.</li>
          <li>Underwear, swimwear and anything sold as final sale.</li>
          <li>Requests made more than 7 days after delivery.</li>
        </ul>

        <h2>Wrong or damaged item</h2>
        <p>
          If we sent the wrong size, the wrong colour, or something arrived damaged, message us with
          a photo within 48 hours of delivery. We replace it or refund you in full, including
          delivery — you do not pay anything for our mistake.
        </p>

        <h2>Refunds</h2>
        <p>
          Refunds go back to the account you paid from, within 5 working days of us receiving and
          checking the piece. Because we pay suppliers up front, a refund on a made-to-order piece
          that is already in production is issued as store credit unless the fault is ours.
        </p>

        <h2>Starting a return</h2>
        <p>
          Quote your order number (for example <span className="mono">THR-260114-8KQ4M</span>) and
          tell us the size you want instead. Reach us on{' '}
          <a href={whatsappLink('Hi Threadline, I would like to exchange an item.')}>WhatsApp</a> or
          email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>

        <p className="small muted">
          Shipping timelines are on the <Link href="/shipping">shipping page</Link>.
        </p>
      </article>
    </div>
  );
}
