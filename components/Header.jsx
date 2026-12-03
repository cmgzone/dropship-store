'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { SITE } from '@/lib/site';

import { useCart } from './CartProvider';

export default function Header({ categories = [] }) {
  const { count } = useCart();
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) return null;

  return (
    <>
      <div className="announcement">
        <span>
          <strong>Factory-direct pricing</strong> · {SITE.freeShippingNote} · Delivery in{' '}
          {SITE.deliveryWindow}
        </span>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              TH
            </span>
            Threadline
          </Link>
          <nav className="nav" aria-label="Main">
            <Link href="/shop">Shop all</Link>
            {categories.slice(0, 5).map((category) => (
              <Link key={category} href={`/shop?category=${encodeURIComponent(category)}`}>
                {category}
              </Link>
            ))}
            <Link href="/about">About</Link>
          </nav>
          <div className="header-actions">
            <Link href="/track" className="nav-track">
              Track order
            </Link>
            <Link href="/cart" className="cart-link">
              Cart
              <span className="cart-count" aria-label={`${count} items in cart`}>
                {count}
              </span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
