import Link from 'next/link';

import { productUrl } from '@/lib/catalog';

import PriceRow from './PriceRow';
import ProductArt from './ProductArt';

export default function ProductCard({ product }) {
  const href = productUrl(product);
  return (
    <article className="product-card">
      <Link href={href} className="product-media" aria-label={product.name}>
        <ProductArt product={product} />
        <span className="badges">
          {product.badge ? <span className="badge badge-accent">{product.badge}</span> : null}
          {product.newArrival ? <span className="badge">New in</span> : null}
        </span>
      </Link>
      <div className="product-body">
        <span className="product-cat">{product.category}</span>
        <h3 className="product-name">
          <Link href={href}>{product.name}</Link>
        </h3>
        <PriceRow product={product} />
      </div>
    </article>
  );
}
