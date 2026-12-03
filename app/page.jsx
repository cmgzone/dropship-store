import Link from 'next/link';

import PriceRow from '@/components/PriceRow';
import ProductArt from '@/components/ProductArt';
import ProductCard from '@/components/ProductCard';
import { featuredProducts, getProduct, newArrivals, productUrl } from '@/lib/catalog';
import { formatKes } from '@/lib/format';
import { FREE_SHIPPING_THRESHOLD_KES } from '@/lib/pricing';
import { SITE } from '@/lib/site';

const HERO_SLUG = 'oversized-heavyweight-hoodie';

export default function HomePage() {
  const hero = getProduct(HERO_SLUG) || featuredProducts(1)[0];
  const bestsellers = featuredProducts(6);
  const fresh = newArrivals(4);

  return (
    <>
      <section className="wrap hero">
        <div className="hero-copy">
          <span className="eyebrow">Mombasa · factory-direct apparel</span>
          <h1 className="hero-title">
            Heavyweight basics,
            <br />
            <em>honestly priced.</em>
          </h1>
          <p className="hero-lede">
            We buy directly from the mills that make for the big labels, then sell to you without
            the mall rent. 460gsm fleece, twice-washed linen, real cotton — nothing that pills after
            two washes.
          </p>
          <div className="hero-actions">
            <Link href="/shop" className="btn btn-accent">
              Shop the collection
            </Link>
            <Link href="/about" className="btn btn-ghost">
              How we price it
            </Link>
          </div>
          <dl className="hero-proof">
            <div>
              <dt className="proof-value">{SITE.deliveryWindow}</dt>
              <dd className="proof-label">Door delivery</dd>
            </div>
            <div>
              <dt className="proof-value">{formatKes(FREE_SHIPPING_THRESHOLD_KES)}+</dt>
              <dd className="proof-label">Ships free in Mombasa</dd>
            </div>
            <div>
              <dt className="proof-value">7 days</dt>
              <dd className="proof-label">Size exchange</dd>
            </div>
          </dl>
        </div>

        <div className="hero-art">
          <Link href={productUrl(hero)} className="hero-frame" aria-label={hero.name}>
            <ProductArt product={hero} />
          </Link>
          <span className="hero-tag">Editor&apos;s pick</span>
          <div className="hero-price-card">
            <span className="label">{hero.name}</span>
            <div className="value">{formatKes(hero.priceKes)}</div>
            <PriceRow product={hero} />
          </div>
        </div>
      </section>

      <div className="ticker">
        <div className="wrap ticker-inner">
          <span>Alibaba-direct sourcing</span>
          <span>Shillings pricing, no FX surprises</span>
          <span>M-Pesa checkout</span>
          <span>Nationwide delivery</span>
        </div>
      </div>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Best sellers</span>
            <h2 className="section-title">The pieces people re-order</h2>
          </div>
          <Link href="/shop" className="btn btn-ghost btn-sm">
            View all
          </Link>
        </div>
        <div className="product-grid">
          {bestsellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <span className="eyebrow">How it works</span>
            <h2 className="section-title">Order today, wear it in two weeks</h2>
          </div>
        </div>
        <div className="steps">
          <article className="step">
            <span className="step-num">Step 01</span>
            <h3>Pick your pieces</h3>
            <p>
              Every item on the site is already in our Mombasa studio sample rack. Choose your size and
              colour — we reserve it for you.
            </p>
          </article>
          <article className="step">
            <span className="step-num">Step 02</span>
            <h3>Pay by transfer</h3>
            <p>
              Checkout gives you our account details and an order number. Send the exact amount and
              we confirm within a few hours, Monday to Saturday.
            </p>
          </article>
          <article className="step">
            <span className="step-num">Step 03</span>
            <h3>We deliver</h3>
            <p>
              10–18 working days to your door anywhere in Kenya, or pick up free in Nyali. You get
              a tracking update at each stage.
            </p>
          </article>
        </div>
      </section>

      <section className="band">
        <div className="wrap band-inner">
          <article className="band-item">
            <h3>Fabric first</h3>
            <p>
              We publish the grams per square metre and fibre mix on every product. If it says
              460gsm, that is what the scale in our studio says.
            </p>
          </article>
          <article className="band-item">
            <h3>One markup, no games</h3>
            <p>
              Our retail price is landed cost times a fixed multiple. No inflated &quot;was&quot;
              prices that were never charged in the first place.
            </p>
          </article>
          <article className="band-item">
            <h3>Real humans</h3>
            <p>
              WhatsApp us and a person in Nyali replies — not a bot. Wrong size? We exchange it
              within 7 days of delivery.
            </p>
          </article>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Just landed</span>
            <h2 className="section-title">New in this week</h2>
          </div>
          <Link href="/shop?sort=newest" className="btn btn-ghost btn-sm">
            See what&apos;s new
          </Link>
        </div>
        <div className="product-grid product-grid-4">
          {fresh.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="cta-band">
          <div>
            <h2>Not sure about sizing? Ask before you pay.</h2>
            <p>
              Send us your height and usual size on WhatsApp and we will tell you exactly what fits.
              No guesswork, no returns drama.
            </p>
          </div>
          <Link href="/contact" className="btn">
            Talk to us
          </Link>
        </div>
      </section>
    </>
  );
}
