import CartView from '@/components/CartView';

export const metadata = {
  title: 'Your cart',
  description: 'Review the pieces you have reserved before checking out with bank transfer.',
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="eyebrow">Step 1 of 2</span>
        <h1 className="page-title">Your cart</h1>
        <p className="page-lede">
          Reserved for this session. Sizes and colours are re-checked against the rack when you
          check out.
        </p>
      </header>
      <CartView />
    </div>
  );
}
