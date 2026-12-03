import CheckoutForm from '@/components/CheckoutForm';

export const metadata = {
  title: 'Checkout',
  description: 'Complete your Threadline order. Bank transfer payment, nationwide delivery.',
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <div className="wrap">
      <header className="page-head">
        <span className="eyebrow">Step 2 of 2</span>
        <h1 className="page-title">Checkout</h1>
        <p className="page-lede">
          Two minutes, no account needed. You get an order number and our bank details as soon as
          you submit.
        </p>
      </header>
      <CheckoutForm />
    </div>
  );
}
