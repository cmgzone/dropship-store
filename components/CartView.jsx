'use client';

import Link from 'next/link';
import { useMemo } from 'react';

import { MAX_QTY_PER_LINE, cartKey, pricedLines } from '@/lib/cart';
import { getProduct } from '@/lib/catalog';
import { formatNgn } from '@/lib/format';
import { basketTotals } from '@/lib/pricing';

import { useCart } from './CartProvider';
import ProductArt from './ProductArt';

export default function CartView() {
  const { lines, ready, setQty, remove } = useCart();
  const priced = useMemo(() => pricedLines(lines, getProduct), [lines]);
  const totals = basketTotals(priced.lines, 'delivery');

  if (!ready) {
    return <p className="muted">Loading your cart…</p>;
  }

  if (priced.lines.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your cart is empty</h2>
        <p>
          Nothing reserved yet. Have a look at the heavyweight tees and hoodies — those are the ones
          people come back for.
        </p>
        <Link href="/shop" className="btn btn-accent">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div>
        {priced.dropped.length > 0 ? (
          <p className="alert alert-info">
            {priced.dropped.length} item{priced.dropped.length === 1 ? '' : 's'} in your saved cart
            {priced.dropped.length === 1 ? ' is' : ' are'} no longer available in that variant and
            {priced.dropped.length === 1 ? ' was' : ' were'} removed.
          </p>
        ) : null}

        <div className="cart-lines">
          {priced.lines.map((line) => {
            const product = getProduct(line.slug);
            const key = cartKey(line);
            return (
              <article className="cart-line" key={key}>
                <Link href={`/product/${line.slug}`} className="cart-line-media">
                  <ProductArt product={product} />
                </Link>
                <div>
                  <h2 className="line-name">
                    <Link href={`/product/${line.slug}`}>{line.name}</Link>
                  </h2>
                  <p className="line-meta">
                    Size {line.size} · {line.color} · {formatNgn(line.unitPriceNgn)} each
                  </p>
                  <div className="line-controls">
                    <div className="qty" role="group" aria-label={`Quantity for ${line.name}`}>
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQty(key, line.qty - 1)}
                        disabled={line.qty <= 1}
                      >
                        −
                      </button>
                      <output>{line.qty}</output>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQty(key, line.qty + 1)}
                        disabled={line.qty >= MAX_QTY_PER_LINE}
                      >
                        +
                      </button>
                    </div>
                    <button type="button" className="link-btn" onClick={() => remove(key)}>
                      Remove
                    </button>
                  </div>
                </div>
                <span className="line-total">{formatNgn(line.lineTotalNgn)}</span>
              </article>
            );
          })}
        </div>
        <p className="lines-footnote">
          Price shown is the price we charge today. If a piece goes on promotion before you pay, we
          honour the lower price.
        </p>
      </div>

      <aside className="summary">
        <h2>Summary</h2>
        <div className="summary-row">
          <span>
            Subtotal · {totals.itemCount} item{totals.itemCount === 1 ? '' : 's'}
          </span>
          <span>{formatNgn(totals.subtotalNgn)}</span>
        </div>
        <div className="summary-row">
          <span>{totals.shippingLabel}</span>
          <span>{totals.shippingNgn === 0 ? 'Free' : formatNgn(totals.shippingNgn)}</span>
        </div>
        <div className="summary-total">
          <span>Total</span>
          <span>{formatNgn(totals.totalNgn)}</span>
        </div>

        {totals.freeShippingGapNgn > 0 ? (
          <p className="gap-note">
            Add {formatNgn(totals.freeShippingGapNgn)} more to unlock free Lagos delivery.
          </p>
        ) : (
          <p className="gap-note">Free Lagos delivery unlocked.</p>
        )}

        <Link href="/checkout" className="btn btn-accent btn-block">
          Checkout
        </Link>
        <p className="summary-note">
          You pay by bank transfer — we show the account details and an order number on the next
          screen. No card details are ever collected here.
        </p>
        <p className="summary-note">
          <Link href="/shop">Continue shopping</Link>
        </p>
      </aside>
    </div>
  );
}
