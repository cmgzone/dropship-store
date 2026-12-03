import Link from 'next/link';

import ProductCard from '@/components/ProductCard';
import { allSizes, categories, filterProducts } from '@/lib/catalog';

export const metadata = {
  title: 'Shop all',
  description:
    'Browse every Threadline piece — heavyweight hoodies, cotton tees, washed linen, denim and knit sets. Shillings prices, nationwide delivery in 10–18 days.',
  alternates: { canonical: '/shop' },
};

const SORTS = [
  { value: '', label: 'Featured' },
  { value: 'newest', label: 'Newest first' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

function withParams(current, patch) {
  const params = new URLSearchParams();
  const merged = { ...current, ...patch };
  for (const [key, value] of Object.entries(merged)) {
    if (value) params.set(key, String(value));
  }
  const query = params.toString();
  return query ? `/shop?${query}` : '/shop';
}

export default async function ShopPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const current = {
    category: typeof sp.category === 'string' ? sp.category : '',
    size: typeof sp.size === 'string' ? sp.size : '',
    search: typeof sp.search === 'string' ? sp.search : '',
    sort: typeof sp.sort === 'string' ? sp.sort : '',
  };

  const results = filterProducts(current);
  const allCategories = categories();
  const sizes = allSizes();
  const filtered = Boolean(current.category || current.size || current.search);

  return (
    <div className="wrap">
      <header className="page-head">
        <span className="eyebrow">The collection</span>
        <h1 className="page-title">
          {current.category ? current.category : 'Everything we make'}
        </h1>
        <p className="page-lede">
          Twelve pieces, made to be worn hard. Every price already includes our Mombasa last-mile
          delivery — nothing is added at checkout except shipping outside Mombasa.
        </p>
      </header>

      <div className="filter-bar">
        <nav className="chips" aria-label="Filter by category">
          <Link
            href={withParams(current, { category: '' })}
            className={`chip${current.category ? '' : ' chip-active'}`}
          >
            All
          </Link>
          {allCategories.map((category) => (
            <Link
              key={category}
              href={withParams(current, { category })}
              className={`chip${current.category === category ? ' chip-active' : ''}`}
            >
              {category}
            </Link>
          ))}
        </nav>

        <form action="/shop" method="get" className="filter-form">
          {current.category ? (
            <input type="hidden" name="category" value={current.category} />
          ) : null}
          <label className="filter-field">
            <span className="sr-only">Search products</span>
            <input
              className="input"
              type="search"
              name="search"
              placeholder="Search fabric, name…"
              defaultValue={current.search}
            />
          </label>
          <label className="filter-field">
            <span className="sr-only">Filter by size</span>
            <select className="select" name="size" defaultValue={current.size}>
              <option value="">Any size</option>
              {sizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
          <label className="filter-field">
            <span className="sr-only">Sort by</span>
            <select className="select" name="sort" defaultValue={current.sort}>
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn btn-sm">
            Apply
          </button>
          {filtered ? (
            <Link href="/shop" className="link-btn">
              Clear
            </Link>
          ) : null}
        </form>
      </div>

      <div className="results-bar">
        <span>
          {results.length} {results.length === 1 ? 'piece' : 'pieces'}
          {current.search ? ` matching “${current.search}”` : ''}
        </span>
        <span>Free Mombasa delivery over KSh 6,000</span>
      </div>

      {results.length === 0 ? (
        <div className="empty-state">
          <h2>Nothing matches that yet</h2>
          <p>
            Our racks are small on purpose. Try a different size or clear the filters to see the full
            collection.
          </p>
          <Link href="/shop" className="btn btn-accent">
            Show everything
          </Link>
        </div>
      ) : (
        <div className="product-grid product-grid-4">
          {results.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
