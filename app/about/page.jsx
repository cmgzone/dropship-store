import Link from 'next/link';

import { SITE } from '@/lib/site';

export const metadata = {
  title: 'About Threadline',
  description:
    'Why Threadline exists: heavyweight basics sourced directly from vetted Alibaba manufacturers, one honest markup, delivered across Kenya.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="wrap">
      <article className="prose">
        <h1>About Threadline</h1>
        <p>
          Threadline is a Mombasa clothing label for people who are tired of paying designer prices for
          thin fabric. We buy heavyweight basics directly from manufacturers we have vetted, ship
          them into our studio in {SITE.city}, and sell them at one honest markup.
        </p>

        <h2>Why we started</h2>
        <p>
          Walk into a mall in Mombasa and a plain 220gsm tee costs as much as a pair of shoes. Order
          the same tee from a factory and it lands for a fraction of that — but only if you know how
          to handle suppliers, freight, duty and the last mile. That friction is the whole product.
          We absorb it and charge for it openly.
        </p>

        <h2>How we price</h2>
        <p>
          Every piece is priced from four numbers we can show you:
        </p>
        <ul>
          <li>The factory cost in USD.</li>
          <li>The exchange rate we are actually buying at.</li>
          <li>Freight, duty and clearing, as a percentage buffer.</li>
          <li>The Mombasa last-mile cost to your door.</li>
        </ul>
        <p>
          Add a fixed markup, round to the nearest KSh 50, and that is the price. No invented
          &quot;compare at&quot; numbers — if you see a crossed-out price, it is a price we genuinely
          charged before.
        </p>

        <h2>What we stock</h2>
        <p>
          A small, deliberate range: tees, hoodies, linen shirts, polos, denim and tailored
          trousers, a slip dress and a two-piece set. If a piece does not survive three washes we do
          not list it.
        </p>

        <h2>Where we are</h2>
        <p>
          Our studio is in {SITE.city}. Pickup is free and you can try sizes on before you take
          anything home. Nationwide delivery takes {SITE.deliveryWindow} because most pieces are
          produced after you order.
        </p>

        <h2>Talk to us</h2>
        <p>
          We are a small team and we answer our own messages. Email{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or see the{' '}
          <Link href="/contact">contact page</Link>.
        </p>
      </article>
    </div>
  );
}
