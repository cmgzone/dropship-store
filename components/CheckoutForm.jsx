'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useTransition } from 'react';

import { placeOrder } from '@/app/checkout/actions';
import { pricedLines } from '@/lib/cart';
import { getProduct } from '@/lib/catalog';
import { formatNgn } from '@/lib/format';
import { NIGERIAN_STATES } from '@/lib/nigeria';
import { basketTotals } from '@/lib/pricing';
import { SITE } from '@/lib/site';

import { useCart } from './CartProvider';

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: 'Lagos',
  notes: '',
};

function Field({ id, label, error, hint, children }) {
  return (
    <div className={`field${id === 'notes' ? ' field-full' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error ? <p className="small muted">{hint}</p> : null}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function CheckoutForm() {
  const router = useRouter();
  const { lines, ready, clear } = useCart();
  const [form, setForm] = useState(EMPTY_FORM);
  const [method, setMethod] = useState('delivery');
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState('');
  const [pending, startTransition] = useTransition();

  const priced = useMemo(() => pricedLines(lines, getProduct), [lines]);
  const totals = basketTotals(priced.lines, method);

  function update(field) {
    return (event) => {
      const { value } = event.target;
      setForm((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined, items: undefined }));
    };
  }

  function submit(event) {
    event.preventDefault();
    setBanner('');

    const payload = {
      customer: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
      },
      delivery: {
        method,
        address: method === 'pickup' ? '' : form.address,
        city: method === 'pickup' ? 'Lekki' : form.city,
        state: method === 'pickup' ? 'Lagos' : form.state,
        notes: form.notes,
      },
      items: priced.lines.map((line) => ({
        slug: line.slug,
        size: line.size,
        color: line.color,
        qty: line.qty,
      })),
    };

    startTransition(async () => {
      const result = await placeOrder(payload);

      if (!result.ok) {
        setErrors(result.errors ?? {});
        setBanner(result.message ?? 'Please check the highlighted fields.');
        return;
      }

      clear();
      router.push(`/order/${result.number}`);
    });
  }

  if (!ready) {
    return <p className="muted">Loading checkout…</p>;
  }

  if (priced.lines.length === 0) {
    return (
      <div className="empty-state">
        <h2>Nothing to check out</h2>
        <p>Your cart is empty, so there is no order to place yet.</p>
        <Link href="/shop" className="btn btn-accent">
          Browse the shop
        </Link>
      </div>
    );
  }

  return (
    <form className="checkout" onSubmit={submit} noValidate>
      <div>
        <section className="form-section">
          <h2>Who is receiving this</h2>
          <p className="section-hint">
            We use your phone number for the delivery rider and your email for the receipt.
          </p>

          <div className="form-grid">
            <Field id="fullName" label="Full name" error={errors.fullName}>
              <input
                id="fullName"
                name="fullName"
                className="input"
                autoComplete="name"
                value={form.fullName}
                onChange={update('fullName')}
                aria-invalid={errors.fullName ? 'true' : undefined}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                required
              />
            </Field>

            <Field id="phone" label="Phone number" error={errors.phone} hint="0803 123 4567">
              <input
                id="phone"
                name="phone"
                className="input"
                inputMode="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={update('phone')}
                aria-invalid={errors.phone ? 'true' : undefined}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                required
              />
            </Field>

            <Field id="email" label="Email address" error={errors.email} hint="Receipts and order updates.">
              <input
                id="email"
                name="email"
                className="input"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update('email')}
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'email-error' : undefined}
                required
              />
            </Field>
          </div>
        </section>

        <section className="form-section">
          <h2>How you want it</h2>
          <div className="method-toggle" role="group" aria-label="Delivery method">
            <button
              type="button"
              className="method"
              aria-pressed={method === 'delivery'}
              onClick={() => setMethod('delivery')}
            >
              <strong>Nationwide delivery</strong>
              <span>₦3,500 · free over ₦75,000 · {SITE.deliveryWindow}</span>
            </button>
            <button
              type="button"
              className="method"
              aria-pressed={method === 'pickup'}
              onClick={() => setMethod('pickup')}
            >
              <strong>Studio pickup</strong>
              <span>Free · {SITE.city}</span>
            </button>
          </div>

          {method === 'delivery' ? (
            <div className="form-grid" style={{ marginTop: 18 }}>
              <Field id="address" label="Street address" error={errors.address}>
                <input
                  id="address"
                  name="address"
                  className="input"
                  autoComplete="street-address"
                  value={form.address}
                  onChange={update('address')}
                  aria-invalid={errors.address ? 'true' : undefined}
                  aria-describedby={errors.address ? 'address-error' : undefined}
                  required
                />
              </Field>

              <Field id="city" label="City or town" error={errors.city}>
                <input
                  id="city"
                  name="city"
                  className="input"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={update('city')}
                  aria-invalid={errors.city ? 'true' : undefined}
                  aria-describedby={errors.city ? 'city-error' : undefined}
                  required
                />
              </Field>

              <Field id="state" label="State" error={errors.state}>
                <select
                  id="state"
                  name="state"
                  className="select"
                  value={form.state}
                  onChange={update('state')}
                  aria-invalid={errors.state ? 'true' : undefined}
                  aria-describedby={errors.state ? 'state-error' : undefined}
                >
                  {NIGERIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                id="notes"
                label="Delivery notes (optional)"
                error={errors.notes}
                hint="Landmark, gate, or a preferred time of day."
              >
                <textarea
                  id="notes"
                  name="notes"
                  className="input"
                  rows={3}
                  value={form.notes}
                  onChange={update('notes')}
                  aria-invalid={errors.notes ? 'true' : undefined}
                />
              </Field>
            </div>
          ) : (
            <p className="small muted" style={{ marginTop: 14 }}>
              Collect at {SITE.city}. We message you when the parcel is ready.
            </p>
          )}
        </section>

        <section className="form-section">
          <h2>Payment</h2>
          <p className="section-hint">
            Bank transfer only. We do not take card details on this site — you transfer to the
            account shown on the next screen and reply with your order number.
          </p>
          <div className="bank-box" style={{ marginTop: 14 }}>
            <dl>
              <dt>Account name</dt>
              <dd>{SITE.bank.accountName}</dd>
              <dt>Bank</dt>
              <dd>{SITE.bank.bankName}</dd>
              <dt>Account number</dt>
              <dd className="mono">{SITE.bank.accountNumber}</dd>
            </dl>
          </div>
        </section>
      </div>

      <aside className="summary">
        <h2>Order summary</h2>
        {priced.lines.map((line) => (
          <div className="summary-row" key={`${line.slug}-${line.size}-${line.color}`}>
            <span>
              {line.qty} × {line.name}
              <br />
              <span className="small muted">
                {line.size} · {line.color}
              </span>
            </span>
            <span>{formatNgn(line.lineTotalNgn)}</span>
          </div>
        ))}
        <div className="summary-row">
          <span>Subtotal</span>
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

        {banner ? (
          <p className="alert alert-error" role="alert">
            {banner}
            {errors.items ? ` ${errors.items}` : ''}
          </p>
        ) : null}

        <button type="submit" className="btn btn-accent btn-block" disabled={pending}>
          {pending ? 'Placing order…' : 'Place order'}
        </button>
        <p className="summary-note">
          Placing an order reserves nothing yet — we confirm stock, then you transfer. Prices are
          re-checked on our side before the order is saved.
        </p>
        <p className="summary-note">
          <Link href="/cart">Back to cart</Link>
        </p>
      </aside>
    </form>
  );
}
