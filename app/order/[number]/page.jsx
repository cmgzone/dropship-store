import Link from 'next/link';
import { notFound } from 'next/navigation';

import { formatDate, formatNgn } from '@/lib/format';
import { STATUS_LABELS, getOrderByNumber } from '@/lib/orders';
import { SITE, whatsappLink } from '@/lib/site';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Order confirmation',
  robots: { index: false, follow: false },
};

export default async function OrderPage({ params }) {
  const { number } = await params;
  const order = await getOrderByNumber(number);
  if (!order) notFound();

  const status = STATUS_LABELS[order.status] ?? order.status;
  const awaiting = order.status === 'pending_payment';
  const whatsappMessage = `Hi Threadline, I just placed order ${order.number}. Here is my transfer receipt.`;

  return (
    <div className="wrap">
      <div className="confirm">
        <div className="confirm-head">
          <span className="eyebrow">{awaiting ? 'One step left' : 'Order received'}</span>
          <h1 className="page-title">
            {awaiting ? 'Thanks — now send the transfer' : 'You are all set'}
          </h1>
          <p className="page-lede">
            Order <span className="order-ref mono">{order.number}</span> was placed{' '}
            {formatDate(order.createdAt)} and saved against{' '}
            <strong>{order.customer.email}</strong>. Keep this number: it is how we match your
            payment.
          </p>
          <p>
            <span className={`pill pill-${order.status}`}>{status}</span>
          </p>
        </div>

        <div className="confirm-panel">
          {awaiting ? (
            <div>
              <h2>Transfer {formatNgn(order.totals.totalNgn)}</h2>
              <div className="bank-box">
                <dl>
                  <dt>Amount</dt>
                  <dd className="mono">{formatNgn(order.totals.totalNgn)}</dd>
                  <dt>Account name</dt>
                  <dd>{SITE.bank.accountName}</dd>
                  <dt>Bank</dt>
                  <dd>{SITE.bank.bankName}</dd>
                  <dt>Account number</dt>
                  <dd className="mono">{SITE.bank.accountNumber}</dd>
                  <dt>Transfer reference</dt>
                  <dd className="mono">{order.number}</dd>
                </dl>
              </div>
              <p className="summary-note">
                Use the order number as your narration. It is the only way we can tie a transfer
                back to you without asking questions.
              </p>
              <p>
                <a
                  className="btn btn-accent"
                  href={whatsappLink(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send proof on WhatsApp
                </a>
              </p>
            </div>
          ) : (
            <div>
              <h2>Payment confirmed</h2>
              <p>
                We have your order marked as <strong>{status.toLowerCase()}</strong>. Watch your
                email and WhatsApp for the dispatch note.
              </p>
              <p>
                <a
                  className="btn btn-ghost"
                  href={whatsappLink(`Hi Threadline, any update on ${order.number}?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask for an update
                </a>
              </p>
            </div>
          )}

          <div className="receipt">
            <h3>Your order</h3>
            {order.items.map((item) => (
              <div className="receipt-line" key={`${item.slug}-${item.size}-${item.color}`}>
                <span>
                  {item.qty} × {item.name}
                  <br />
                  <span className="small muted">
                    {item.size} · {item.color}
                  </span>
                </span>
                <span>{formatNgn(item.lineTotalNgn)}</span>
              </div>
            ))}
            <div className="receipt-line">
              <span>Subtotal</span>
              <span>{formatNgn(order.totals.subtotalNgn)}</span>
            </div>
            <div className="receipt-line">
              <span>{order.totals.shippingLabel}</span>
              <span>
                {order.totals.shippingNgn === 0 ? 'Free' : formatNgn(order.totals.shippingNgn)}
              </span>
            </div>
            <div className="receipt-line receipt-total">
              <span>Total</span>
              <span>{formatNgn(order.totals.totalNgn)}</span>
            </div>
          </div>

          <div>
            <h3>Delivery</h3>
            <p className="small muted">
              {order.delivery.method === 'pickup' ? (
                <>Studio pickup — {SITE.city}</>
              ) : (
                <>
                  {order.delivery.address}, {order.delivery.city}, {order.delivery.state}
                </>
              )}
              {order.delivery.notes ? (
                <>
                  <br />
                  Notes: {order.delivery.notes}
                </>
              ) : null}
              <br />
              Contact: {order.customer.fullName} · {order.customer.phone}
            </p>
          </div>
        </div>

        <div className="next-steps">
          <h2>What happens next</h2>
          <ol>
            <li>You transfer {formatNgn(order.totals.totalNgn)} with the order number as narration.</li>
            <li>We confirm the payment and move the order to sourcing — usually within one working day.</li>
            <li>Your pieces are cut and shipped, then delivered or ready for pickup in {SITE.deliveryWindow}.</li>
          </ol>
          <p className="small muted">
            Anything unclear? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or message us
            on WhatsApp — quote {order.number}.
          </p>
        </div>

        <div className="confirm-actions">
          <Link href="/shop" className="btn btn-accent">
            Keep shopping
          </Link>
          <Link href="/track" className="btn btn-ghost">
            Track this order
          </Link>
        </div>
      </div>
    </div>
  );
}
