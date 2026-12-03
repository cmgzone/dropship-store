import Link from 'next/link';

import { formatDate, formatNgn } from '@/lib/format';
import { STATUS_LABELS, getOrderByNumber } from '@/lib/orders';
import { SITE, whatsappLink } from '@/lib/site';

export const metadata = {
  title: 'Track your order',
  description:
    'Look up a Threadline order with your THR reference and see where it is right now.',
  alternates: { canonical: '/track' },
  robots: { index: false, follow: true },
};

export default async function TrackPage({ searchParams }) {
  const params = await searchParams;
  const raw = typeof params?.order === 'string' ? params.order.trim() : '';
  const order = raw ? await getOrderByNumber(raw) : null;
  const status = order ? STATUS_LABELS[order.status] ?? order.status : '';

  return (
    <div className="wrap">
      <header className="page-head">
        <span className="eyebrow">Order lookup</span>
        <h1 className="page-title">Track your order</h1>
        <p className="page-lede">
          Enter the reference from your confirmation page, e.g.{' '}
          <span className="mono">THR-260114-8KQ4M</span>. Case does not matter.
        </p>
      </header>

      <form className="filter-bar" action="/track" method="get">
        <div className="filter-form">
          <div className="filter-field">
            <label className="sr-only" htmlFor="order">
              Order number
            </label>
            <input
              id="order"
              name="order"
              className="input"
              defaultValue={raw}
              placeholder="THR-260114-8KQ4M"
              autoComplete="off"
              required
            />
          </div>
          <button type="submit" className="btn btn-accent">
            Look up
          </button>
        </div>
      </form>

      {raw && !order ? (
        <p className="alert alert-error" role="alert">
          No order matches <span className="mono">{raw}</span>. Check the reference on your
          confirmation page, or message us on{' '}
          <a href={whatsappLink(`Hi Threadline, I cannot find my order ${raw}.`)}>WhatsApp</a>.
        </p>
      ) : null}

      {order ? (
        <div className="confirm" style={{ paddingTop: 24 }}>
          <div className="confirm-head">
            <span className="eyebrow">Found it</span>
            <h1 className="page-title">
              <span className="order-ref mono">{order.number}</span>
            </h1>
            <p>
              <span className={`pill pill-${order.status}`}>{status}</span>
            </p>
            <p className="small muted">
              Placed {formatDate(order.createdAt)} · {formatNgn(order.totals.totalNgn)} ·{' '}
              {order.totals.itemCount} item{order.totals.itemCount === 1 ? '' : 's'}
            </p>
          </div>

          <div className="confirm-panel">
            <h2>Progress</h2>
            <div className="next-steps">
              <ol>
                {order.history.map((entry) => (
                  <li key={`${entry.status}-${entry.at}`}>
                    <strong>{STATUS_LABELS[entry.status] ?? entry.status}</strong> —{' '}
                    {formatDate(entry.at)}
                    {entry.note ? ` · ${entry.note}` : ''}
                  </li>
                ))}
              </ol>
            </div>

            <div className="receipt">
              {order.items.map((item) => (
                <div className="receipt-line" key={`${item.slug}-${item.size}-${item.color}`}>
                  <span>
                    {item.qty} × {item.name} · {item.size} · {item.color}
                  </span>
                  <span>{formatNgn(item.lineTotalNgn)}</span>
                </div>
              ))}
            </div>

            <p className="summary-note">
              {order.status === 'pending_payment'
                ? `Transfer ${formatNgn(order.totals.totalNgn)} to ${SITE.bank.bankName} ${SITE.bank.accountNumber} using the order number as narration.`
                : `Questions about this order? Quote ${order.number} on WhatsApp or email ${SITE.email}.`}
            </p>
          </div>

          <div className="confirm-actions">
            <Link href={`/order/${order.number}`} className="btn btn-accent">
              Open full order
            </Link>
            <a
              className="btn btn-ghost"
              href={whatsappLink(`Hi Threadline, any update on ${order.number}?`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
