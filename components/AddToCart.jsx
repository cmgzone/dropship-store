'use client';

import Link from 'next/link';
import { useState } from 'react';

import { MAX_QTY_PER_LINE, cartKey } from '@/lib/cart';

import { useCart } from './CartProvider';

export default function AddToCart({ product }) {
  const { add, lines } = useCart();
  const sizes = product.sizes || [];
  const colors = product.colors || [];

  const [size, setSize] = useState(sizes.includes('M') ? 'M' : sizes[0]);
  const [color, setColor] = useState(colors[0]?.name || 'Default');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const activeColor = colors.find((entry) => entry.name === color) || colors[0];
  const key = cartKey({ slug: product.slug, size, color });
  const inCart = lines.find((line) => cartKey(line) === key);
  const remaining = MAX_QTY_PER_LINE - (inCart?.qty || 0);

  function handleAdd() {
    add({ slug: product.slug, size, color, qty });
    setAdded(true);
  }

  return (
    <div className="add-to-cart">
      <div className="opt">
        <div className="opt-head">
          <span>Colour</span>
          <span className="value">{color}</span>
        </div>
        <div className="swatches">
          {colors.map((entry) => (
            <button
              key={entry.name}
              type="button"
              className="swatch"
              aria-pressed={entry.name === color}
              onClick={() => {
                setColor(entry.name);
                setAdded(false);
              }}
            >
              <span className="swatch-dot" style={{ background: entry.hex }} aria-hidden="true" />
              {entry.name}
            </button>
          ))}
        </div>
      </div>

      <div className="opt">
        <div className="opt-head">
          <span>Size</span>
          <span className="value">{product.fit}</span>
        </div>
        <div className="sizes">
          {sizes.map((entry) => (
            <button
              key={entry}
              type="button"
              className="size-btn"
              aria-pressed={entry === size}
              onClick={() => {
                setSize(entry);
                setAdded(false);
              }}
            >
              {entry}
            </button>
          ))}
        </div>
      </div>

      <div className="buy-row">
        <div className="qty" role="group" aria-label="Quantity">
          <button
            type="button"
            onClick={() => {
              setQty((current) => Math.max(1, current - 1));
              setAdded(false);
            }}
            aria-label="Decrease quantity"
            disabled={qty <= 1}
          >
            −
          </button>
          <output aria-live="polite">{qty}</output>
          <button
            type="button"
            onClick={() => {
              setQty((current) => Math.min(MAX_QTY_PER_LINE, current + 1));
              setAdded(false);
            }}
            aria-label="Increase quantity"
            disabled={qty >= MAX_QTY_PER_LINE}
          >
            +
          </button>
        </div>
        <button type="button" className="btn btn-accent btn-add" onClick={handleAdd}>
          Add to cart
        </button>
      </div>

      {added ? (
        <p className="add-note" role="status">
          Added {qty} × {activeColor?.name} / {size}.{' '}
          <Link href="/cart" className="link-btn">
            Go to cart
          </Link>
        </p>
      ) : null}

      {inCart ? (
        <p className="add-note muted-note">
          You already have {inCart.qty} of this variant in your cart
          {remaining > 0 ? ` — ${remaining} more available per order` : ''}.
        </p>
      ) : null}

      <ul className="assurance">
        <li>Bank transfer checkout — no card needed</li>
        <li>Delivered in 10–18 working days, nationwide</li>
        <li>Free pickup in Lekki, or free Lagos delivery over ₦75,000</li>
        <li>7-day size exchange on unworn items</li>
      </ul>
    </div>
  );
}
