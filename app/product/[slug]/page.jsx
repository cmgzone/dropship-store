import Link from 'next/link';
import { notFound } from 'next/navigation';

import AddToCart from '@/components/AddToCart';
import ProductArt from '@/components/ProductArt';
import ProductCard from '@/components/ProductCard';
import { allProducts, getProduct, productUrl, relatedProducts } from '@/lib/catalog';
import { formatNgn } from '@/lib/format';
import { productEconomics } from '@/lib/pricing';
import { SITE } from '@/lib/site';

export function generateStaticParams() {
  return allProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'Product not found' };

  return {
    title: `${product.name} — ${formatNgn(product.priceNgn)}`,
    description: `${product.tagline} ${product.fabric}. Delivered across Nigeria in ${SITE.deliveryWindow}. Bank transfer checkout.`,
    alternates: { canonical: productUrl(product) },
    openGraph: {
      type: 'website',
      title: `${product.name} · ${SITE.name}`,
      description: product.tagline,
      url: `${SITE.url}${productUrl(product)}`,
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product, 3);
  const economics = productEconomics(product);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.slug.toUpperCase(),
    brand: { '@type': 'Brand', name: SITE.name },
    category: product.category,
    material: product.fabric,
    color: product.colors.map((colour) => colour.name).join(', '),
    offers: {
      '@type': 'Offer',
      url: `${SITE.url}${productUrl(product)}`,
      priceCurrency: 'NGN',
      price: product.priceNgn,
      priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: SITE.legalName },
    },
  };

  return (
    <div className="wrap">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop">Shop</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/shop?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="pdp">
        <div className="pdp-gallery">
          <div className="pdp-art">
            <ProductArt product={product} />
          </div>
          <div className="pdp-gallery-note">
            <span>Studio illustration — exact fabric shots on request</span>
            <span>MOQ {product.supplier.moq} units at source</span>
          </div>
        </div>

        <div className="pdp-info">
          <span className="eyebrow">{product.category}</span>
          <h1 className="pdp-title">{product.name}</h1>
          <p className="pdp-tagline">{product.tagline}</p>

          <div className="pdp-price">
            <span>{formatNgn(product.priceNgn)}</span>
            {product.compareAtNgn > product.priceNgn ? (
              <s className="price-compare">{formatNgn(product.compareAtNgn)}</s>
            ) : null}
          </div>

          <AddToCart product={product} />

          <div className="pdp-details">
            <details className="detail-row" open>
              <summary>Description</summary>
              <div className="detail-body">
                <p>{product.description}</p>
              </div>
            </details>

            <details className="detail-row">
              <summary>Fabric &amp; fit</summary>
              <div className="detail-body">
                <p>
                  <strong>Fabric:</strong> {product.fabric}
                </p>
                <p style={{ marginTop: 8 }}>
                  <strong>Fit:</strong> {product.fit}
                </p>
                <p style={{ marginTop: 8 }}>
                  <strong>Sizes stocked:</strong> {product.sizes.join(' · ')}
                </p>
              </div>
            </details>

            <details className="detail-row">
              <summary>Why we rate it</summary>
              <div className="detail-body">
                <ul className="feature-list">
                  {product.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </details>

            <details className="detail-row">
              <summary>Delivery &amp; returns</summary>
              <div className="detail-body">
                <p>
                  We deliver nationwide in {SITE.deliveryWindow}, or you can pick up free in{' '}
                  {SITE.city}. Lagos delivery is free on orders over ₦75,000, otherwise ₦3,500.
                  Unworn items can be exchanged for another size within 7 days of delivery.
                </p>
                <p style={{ marginTop: 8 }}>
                  <Link href="/shipping">Full shipping policy</Link> ·{' '}
                  <Link href="/returns">Returns policy</Link>
                </p>
              </div>
            </details>
          </div>

          <div className="supplier-note">
            <strong>Sourcing note.</strong> This piece is made by an Alibaba-verified supplier
            ({product.supplier.platform}, MOQ {product.supplier.moq} units,{' '}
            {product.supplier.leadTimeDays}-day production). Landed cost today is roughly{' '}
            {formatNgn(economics.landedCostNgn)} per unit after freight, duty and our Lagos
            last-mile — that is the number behind the price above, not a made-up &quot;compare
            at&quot;.
          </div>
        </div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Pairs well with</span>
            <h2 className="section-title">Complete the fit</h2>
          </div>
          <Link href="/shop" className="btn btn-ghost btn-sm">
            All products
          </Link>
        </div>
        <div className="product-grid">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
    </div>
  );
}
