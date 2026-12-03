import './globals.css';
import './store.css';
import './shop.css';
import './commerce.css';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { CartProvider } from '@/components/CartProvider';
import { categories } from '@/lib/catalog';
import { SITE } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    'Kenyan clothing brand',
    'buy hoodie Kenya',
    'heavyweight tee Mombasa',
    'linen set Kenya',
    'affordable streetwear Kenya',
    'clothes online Mombasa',
  ],
  authors: [{ name: SITE.legalName }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_KE',
    url: SITE.url,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: 'shopping',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#17130e',
};

const organisationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: SITE.legalName,
  alternateName: SITE.name,
  url: SITE.url,
  description: SITE.description,
  email: SITE.email,
  currenciesAccepted: 'KES',
  paymentAccepted: 'M-Pesa',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mombasa',
    addressRegion: 'Mombasa',
    addressCountry: 'NG',
    streetAddress: SITE.city,
  },
  areaServed: { '@type': 'Country', name: 'Kenya' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-NG">
      <body>
        <CartProvider>
          <Header categories={categories()} />
          <main className="site-main">{children}</main>
          <Footer />
        </CartProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }}
        />
      </body>
    </html>
  );
}
