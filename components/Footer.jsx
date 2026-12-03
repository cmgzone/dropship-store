'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { currentYear, SITE } from '@/lib/site';

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">
                TH
              </span>
              Threadline
            </Link>
            <p>
              A Mombasa clothing label working directly with heavyweight fabric mills on Alibaba. No
              middlemen, no fake markdowns — just honest garments at factory-adjacent prices.
            </p>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <ul>
              <li>
                <Link href="/shop">All products</Link>
              </li>
              <li>
                <Link href="/shop?category=Hoodies">Hoodies</Link>
              </li>
              <li>
                <Link href="/shop?category=T-Shirts">T-shirts</Link>
              </li>
              <li>
                <Link href="/shop?category=Sets">Sets</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Help</h4>
            <ul>
              <li>
                <Link href="/shipping">Shipping &amp; delivery</Link>
              </li>
              <li>
                <Link href="/returns">Returns</Link>
              </li>
              <li>
                <Link href="/track">Track an order</Link>
              </li>
              <li>
                <Link href="/contact">Contact us</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/terms">Terms</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {currentYear()} {SITE.legalName}. {SITE.city}.
          </span>
          <span>M-Pesa only · Prices in shillings · Items ship from our Mombasa studio</span>
        </div>
      </div>
    </footer>
  );
}
