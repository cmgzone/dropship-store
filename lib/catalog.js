/**
 * Catalogue for Threadline — a Nigeria-first apparel dropship store.
 *
 * Sourcing model: every SKU is listed on Alibaba and ordered from the supplier
 * only after a customer pays. `supplier` holds the unit cost and lead time used
 * by the pricing engine and the admin margin report.
 *
 * IMPORTANT: supplier names below are sample records. Replace them with your
 * real verified suppliers before you take real money — the admin dashboard
 * flags any SKU whose `supplier.verified` is false.
 */

const TOPS = ['S', 'M', 'L', 'XL', 'XXL'];
const DRESS = ['XS', 'S', 'M', 'L', 'XL'];
const BOTTOMS = ['28', '30', '32', '34', '36'];

const color = (name, hex) => ({ name, hex });

export const products = [
  {
    slug: 'oversized-heavyweight-hoodie',
    name: 'Oversized Heavyweight Hoodie',
    category: 'Hoodies',
    tagline: '460gsm brushed cotton, boxy shoulder, dropped armhole.',
    priceNgn: 34500,
    compareAtNgn: 42000,
    badge: 'Best seller',
    featured: true,
    newArrival: false,
    sizes: TOPS,
    colors: [
      color('Bone', '#e7dfd1'),
      color('Charcoal', '#3a3a3c'),
      color('Moss', '#4e5a43'),
    ],
    art: { silhouette: 'hoodie', from: '#d9d2c3', to: '#a99f8c' },
    fabric: '80% cotton, 20% polyester fleece — 460gsm',
    fit: 'Oversized. Size down for a regular fit.',
    description:
      'The hoodie that carries the whole rotation: dense fleece, a double-layer hood that actually holds its shape, and a hem that sits just below the hip. Pairs with the cargo pants and the straight-leg jeans.',
    features: [
      '460gsm brushed-back fleece',
      'Double-layer hood with flat drawcord',
      'Ribbed cuffs and hem that keep their tension',
      'Kangaroo pocket with reinforced bar tacks',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Guangzhou Hanlin Garment Co., Ltd.',
      costUsd: 9.4,
      moq: 1,
      leadTimeDays: [7, 14],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'relaxed-linen-shirt',
    name: 'Relaxed Linen Shirt',
    category: 'Shirts',
    tagline: 'Washed European flax, camp collar, breathable for Lagos heat.',
    priceNgn: 24500,
    compareAtNgn: 30000,
    badge: 'Hot weather pick',
    featured: true,
    newArrival: false,
    sizes: TOPS,
    colors: [
      color('Chalk', '#efe9dd'),
      color('Sand', '#cbb99a'),
      color('Ink', '#26262b'),
    ],
    art: { silhouette: 'shirt', from: '#e6ded0', to: '#b9ab93' },
    fabric: '100% washed linen, 150gsm',
    fit: 'Relaxed. True to size.',
    description:
      'Linen does the heavy lifting in a 32°C city. Cut wide through the body with a soft camp collar, then washed twice so it drapes instead of standing up. Wear it open over a tee or buttoned with tailored trousers.',
    features: [
      'Washed 100% linen — soft from the first wear',
      'Camp collar sits flat without fusing',
      'Mother-of-pearl style buttons',
      'Side vents for airflow',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Hangzhou Linens Trade Co., Ltd.',
      costUsd: 6.8,
      moq: 2,
      leadTimeDays: [8, 15],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'baggy-cargo-pants',
    name: 'Baggy Cargo Pants',
    category: 'Bottoms',
    tagline: 'Ripstop cotton, six pockets, adjustable hem cords.',
    priceNgn: 29900,
    compareAtNgn: 36500,
    badge: null,
    featured: true,
    newArrival: false,
    sizes: BOTTOMS,
    colors: [
      color('Olive', '#5b5f43'),
      color('Black', '#202022'),
      color('Khaki', '#b9a37c'),
    ],
    art: { silhouette: 'pants', from: '#cfc6b2', to: '#8f8874' },
    fabric: '100% cotton ripstop, 240gsm',
    fit: 'Baggy through the leg. Model wears 32.',
    description:
      'A proper utility shape: high rise, roomy thigh, tapered ankle you can cinch. Ripstop holds a crease and shrugs off the harmattan dust.',
    features: [
      'Six pockets including two bellowed cargo pockets',
      'Adjustable bungee hems',
      'Metal YKK-style zip fly',
      'Double-stitched inseam',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Fujian Rongsheng Apparel Co., Ltd.',
      costUsd: 8.2,
      moq: 2,
      leadTimeDays: [9, 16],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'ribbed-knit-midi-dress',
    name: 'Ribbed Knit Midi Dress',
    category: 'Dresses',
    tagline: 'Stretch rib that skims — square neck, side slit.',
    priceNgn: 27500,
    compareAtNgn: 33000,
    badge: 'Restocked',
    featured: true,
    newArrival: true,
    sizes: DRESS,
    colors: [
      color('Espresso', '#4a372c'),
      color('Cream', '#efe4d3'),
      color('Black', '#1d1d1f'),
    ],
    art: { silhouette: 'dress', from: '#d8cec0', to: '#9c8d7c' },
    fabric: '68% viscose, 27% nylon, 5% elastane',
    fit: 'Body-skimming with stretch. True to size.',
    description:
      'The dress you can wear to dinner and to a 9am meeting. Dense rib keeps its shape through the day and the side slit gives you a stride.',
    features: [
      '4-way stretch rib knit',
      'Square neckline with clean binding',
      'Midi length — 118cm on a size M',
      'Fully opaque, no lining needed',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Dongguan Yixin Knitting Co., Ltd.',
      costUsd: 7.6,
      moq: 1,
      leadTimeDays: [7, 13],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'two-piece-linen-set',
    name: 'Two-Piece Linen Set',
    category: 'Sets',
    tagline: 'Camp shirt and drawstring short in matching washed linen.',
    priceNgn: 39900,
    compareAtNgn: 48000,
    badge: 'Complete look',
    featured: true,
    newArrival: false,
    sizes: TOPS,
    colors: [
      color('Oat', '#ded3bf'),
      color('Terracotta', '#b4654a'),
      color('Forest', '#3f4a3c'),
    ],
    art: { silhouette: 'set', from: '#ded2bd', to: '#a08f77' },
    fabric: '100% washed linen, 160gsm',
    fit: 'Relaxed top, elastic-waist short. True to size.',
    description:
      'One decision instead of two. Matching camp-collar shirt and a short with a flat drawstring and deep side pockets, both in the same washed linen so the colour never drifts.',
    features: [
      'Sold as a set — shirt and short',
      'Elastic waist with flat drawcord',
      'Deep side-seam pockets',
      'Colour-matched across both pieces',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Hangzhou Linens Trade Co., Ltd.',
      costUsd: 11.2,
      moq: 1,
      leadTimeDays: [9, 16],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'heavyweight-cotton-tee',
    name: 'Heavyweight Cotton Tee',
    category: 'T-Shirts',
    tagline: '260gsm combed cotton, boxy body, no side seams.',
    priceNgn: 16500,
    compareAtNgn: 21000,
    badge: 'Best value',
    featured: false,
    newArrival: false,
    sizes: TOPS,
    colors: [
      color('White', '#f4f1ea'),
      color('Black', '#1b1b1d'),
      color('Clay', '#b9785c'),
    ],
    art: { silhouette: 'tee', from: '#e8e2d5', to: '#b3ab99' },
    fabric: '100% combed cotton, 260gsm',
    fit: 'Boxy and slightly cropped. True to size.',
    description:
      'The tee that makes a ₦16,500 outfit look considered. Combed cotton loops are denser, so it stays opaque and holds a collar through repeated washes.',
    features: [
      '260gsm — no transparency',
      'Tubular body, no side seams to twist',
      'Ribbed collar with taped neck',
      'Pre-shrunk and bio-washed',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Ningbo Cotton Works Co., Ltd.',
      costUsd: 4.3,
      moq: 3,
      leadTimeDays: [6, 12],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'cropped-denim-jacket',
    name: 'Cropped Denim Jacket',
    category: 'Jackets',
    tagline: 'Rigid 12oz selvedge-style denim, boxy cropped hem.',
    priceNgn: 44900,
    compareAtNgn: 54000,
    badge: null,
    featured: true,
    newArrival: true,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      color('Mid indigo', '#4a628a'),
      color('Washed black', '#35363a'),
    ],
    art: { silhouette: 'jacket', from: '#c3c8d2', to: '#7b8494' },
    fabric: '100% cotton denim, 12oz',
    fit: 'Cropped and boxy. Size up for layering.',
    description:
      'Structured denim that creases at the elbow and softens into your shape. Cropped at the waist so it works over the knit dress and the ribbed top.',
    features: [
      '12oz rigid denim that fades honestly',
      'Chest flap pockets, waist pockets',
      'Antique brass hardware',
      'Cropped hem, boxy shoulder',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Zhongshan Denim Union Co., Ltd.',
      costUsd: 12.5,
      moq: 1,
      leadTimeDays: [10, 18],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'pleated-maxi-skirt',
    name: 'Pleated Maxi Skirt',
    category: 'Skirts',
    tagline: 'Knife pleats that hold, flat waistband, fluid drape.',
    priceNgn: 22900,
    compareAtNgn: 28000,
    badge: null,
    featured: false,
    newArrival: true,
    sizes: DRESS,
    colors: [
      color('Bronze', '#b08a5f'),
      color('Slate', '#5c6169'),
      color('Black', '#1e1e20'),
    ],
    art: { silhouette: 'skirt', from: '#d6cdbe', to: '#96897a' },
    fabric: '100% recycled polyester, heat-set pleats',
    fit: 'High rise, floor-grazing length. True to size.',
    description:
      'Heat-set knife pleats mean it survives a suitcase and a full day of sitting. The waistband is flat at the front so it tucks cleanly under a cropped tee.',
    features: [
      'Heat-set pleats — no ironing',
      'Flat front waistband with invisible side zip',
      'Full lining to the knee',
      '104cm length on a size M',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Shaoxing Textile Mill Co., Ltd.',
      costUsd: 6.1,
      moq: 2,
      leadTimeDays: [8, 14],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'waffle-knit-track-set',
    name: 'Waffle Knit Track Set',
    category: 'Sets',
    tagline: 'Textured waffle knit, elastic waist, tapered leg.',
    priceNgn: 36500,
    compareAtNgn: 44000,
    badge: null,
    featured: false,
    newArrival: false,
    sizes: TOPS,
    colors: [
      color('Cement', '#c9c4ba'),
      color('Navy', '#2a3142'),
      color('Rust', '#a95f42'),
    ],
    art: { silhouette: 'set', from: '#d3cec4', to: '#928c80' },
    fabric: '72% cotton, 24% polyester, 4% elastane waffle knit',
    fit: 'Relaxed top with tapered jogger. True to size.',
    description:
      'Travel-day uniform: a waffle knit crew and matching tapered jogger, warm enough for a cold flight, light enough to wear in traffic.',
    features: [
      'Sold as a set',
      'Rib cuffs and hem',
      'Zip side pockets on the jogger',
      'Breathable honeycomb texture',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Quanzhou Knitwear Group Co., Ltd.',
      costUsd: 10.4,
      moq: 1,
      leadTimeDays: [9, 15],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'satin-slip-dress',
    name: 'Satin Slip Dress',
    category: 'Dresses',
    tagline: 'Bias-cut satin, adjustable straps, cowl back.',
    priceNgn: 28900,
    compareAtNgn: 35000,
    badge: 'Event-ready',
    featured: false,
    newArrival: true,
    sizes: DRESS,
    colors: [
      color('Champagne', '#dcc9a6'),
      color('Wine', '#6b2c39'),
      color('Onyx', '#1c1c1e'),
    ],
    art: { silhouette: 'slip', from: '#dcd3c6', to: '#a3937f' },
    fabric: '100% recycled satin polyester, 110gsm',
    fit: 'Bias-cut, true to size. Straps adjust.',
    description:
      'Bias cut is why it moves like water and skims instead of clinging. A dress you can fold into a bag and shake out at the venue.',
    features: [
      'Bias-cut for a fluid drape',
      'Adjustable spaghetti straps',
      'Cowl back detail',
      'Fully lined bodice',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Suzhou Silk Garments Co., Ltd.',
      costUsd: 7.9,
      moq: 1,
      leadTimeDays: [8, 15],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'straight-leg-jeans',
    name: 'Straight-Leg Jeans',
    category: 'Bottoms',
    tagline: 'Rigid 13oz denim, mid rise, clean straight leg.',
    priceNgn: 34900,
    compareAtNgn: 42000,
    badge: null,
    featured: true,
    newArrival: false,
    sizes: BOTTOMS,
    colors: [
      color('Raw indigo', '#3d5170'),
      color('Stonewash', '#8d9db4'),
      color('Black', '#26262a'),
    ],
    art: { silhouette: 'jeans', from: '#c9cdd6', to: '#7d8494' },
    fabric: '100% cotton denim, 13oz',
    fit: 'Mid rise, straight from hip to hem.',
    description:
      'No stretch, no fade gimmicks — just denim with a straight leg that sits on a sneaker or a boot. Sized 28 to 36.',
    features: [
      '13oz rigid denim',
      'Five-pocket construction',
      'Mid rise with a clean straight leg',
      'Chain-stitched hem',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Zhongshan Denim Union Co., Ltd.',
      costUsd: 9.8,
      moq: 2,
      leadTimeDays: [10, 17],
      verified: false,
      url: '',
    },
  },
  {
    slug: 'oversized-polo-shirt',
    name: 'Oversized Polo Shirt',
    category: 'Shirts',
    tagline: 'Piquéd cotton, open collar, longer back hem.',
    priceNgn: 23500,
    compareAtNgn: 29000,
    badge: null,
    featured: false,
    newArrival: false,
    sizes: TOPS,
    colors: [
      color('Cream', '#ece4d4'),
      color('Olive', '#5a6047'),
      color('Black', '#1f1f21'),
    ],
    art: { silhouette: 'polo', from: '#dfd8c9', to: '#a29a87' },
    fabric: '100% cotton piqué, 220gsm',
    fit: 'Oversized. True to size.',
    description:
      'A polo without the country-club energy: dropped shoulder, open placket, longer back hem. Works with the cargo pants and the straight-leg jeans.',
    features: [
      '220gsm cotton piqué',
      'Ribbed open collar',
      'Dropped shoulder, boxy body',
      'Split hem, longer at the back',
    ],
    supplier: {
      platform: 'Alibaba',
      name: 'Ningbo Cotton Works Co., Ltd.',
      costUsd: 6.4,
      moq: 2,
      leadTimeDays: [7, 13],
      verified: false,
      url: '',
    },
  },
];

const bySlug = new Map(products.map((product) => [product.slug, product]));

export function getProduct(slug) {
  return bySlug.get(slug);
}

export function allProducts() {
  return products;
}

export function categories() {
  return [...new Set(products.map((product) => product.category))];
}

export function allSizes() {
  const order = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36'];
  const present = new Set(products.flatMap((product) => product.sizes));
  return order.filter((size) => present.has(size));
}

export function productUrl(product) {
  return `/product/${product.slug}`;
}

export function featuredProducts(limit = 6) {
  return products.filter((product) => product.featured).slice(0, limit);
}

export function newArrivals(limit = 4) {
  return products.filter((product) => product.newArrival).slice(0, limit);
}

export function relatedProducts(product, limit = 3) {
  const sameCategory = products.filter(
    (candidate) => candidate.slug !== product.slug && candidate.category === product.category,
  );
  const others = products.filter(
    (candidate) => candidate.slug !== product.slug && candidate.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

/** Server-side filtering used by /shop. */
export function filterProducts({ category, size, search, maxPrice, sort } = {}) {
  let result = products.slice();

  if (category) {
    result = result.filter((product) => product.category.toLowerCase() === String(category).toLowerCase());
  }
  if (size) {
    result = result.filter((product) => product.sizes.includes(String(size)));
  }
  const max = Number(maxPrice);
  if (Number.isFinite(max) && max > 0) {
    result = result.filter((product) => product.priceNgn <= max);
  }
  const term = String(search ?? '').trim().toLowerCase();
  if (term) {
    result = result.filter((product) =>
      [product.name, product.category, product.tagline, product.fabric]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }

  switch (sort) {
    case 'price-asc':
      result.sort((a, b) => a.priceNgn - b.priceNgn);
      break;
    case 'price-desc':
      result.sort((a, b) => b.priceNgn - a.priceNgn);
      break;
    case 'newest':
      result.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
      break;
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return result;
}
