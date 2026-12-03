import { formatKes } from '@/lib/format';

export function discountPercent(product) {
  const compare = Number(product?.compareAtKes);
  const price = Number(product?.priceKes);
  if (!Number.isFinite(compare) || !Number.isFinite(price)) return 0;
  if (compare <= price || compare <= 0) return 0;
  return Math.round(((compare - price) / compare) * 100);
}

export default function PriceRow({ product, size = 'md' }) {
  const off = discountPercent(product);
  return (
    <p className="price-row" data-size={size}>
      <span className="price">{formatKes(product.priceKes)}</span>
      {off > 0 ? (
        <>
          <s className="price-compare">{formatKes(product.compareAtKes)}</s>
          <span className="price-off">{off}% off</span>
        </>
      ) : null}
    </p>
  );
}
