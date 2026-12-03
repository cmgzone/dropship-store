import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { logout, setOrderStatus } from '@/app/admin/actions';
import { ADMIN_COOKIE, isAdminConfigured, verifySessionValue } from '@/lib/admin';
import { formatDate, formatKes, formatPercent } from '@/lib/format';
import { ORDER_STATUSES, STATUS_LABELS, listOrders, summariseOrders } from '@/lib/orders';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Orders',
  robots: { index: false, follow: false },
};

export default async function AdminPage({ searchParams }) {
  if (!isAdminConfigured()) {
    redirect('/admin/login?error=config');
  }

  const store = await cookies();
  if (!verifySessionValue(store.get(ADMIN_COOKIE)?.value)) {
    redirect('/admin/login');
  }

  const params = await searchParams;
  const updated = typeof params?.updated === 'string' ? params.updated : '';
  const error = typeof params?.error === 'string' ? params.error : '';

  const orders = await listOrders();
  const stats = summariseOrders(orders);

  return (
    <div className="admin-shell">
      <div className="admin-bar">
        <div>
          <strong>Threadline · orders</strong>
          <p className="small muted">
            {stats.orderCount} order{stats.orderCount === 1 ? '' : 's'} · {stats.openCount} open ·{' '}
            {stats.units} unit{stats.units === 1 ? '' : 's'}
          </p>
        </div>
        <div className="admin-bar-actions">
          <Link href="/" className="btn btn-ghost btn-sm">
            View store
          </Link>
          <form action={logout}>
            <button type="submit" className="btn btn-ghost btn-sm">
              Sign out
            </button>
          </form>
        </div>
      </div>

      {updated ? (
        <p className="alert alert-info" role="status">
          Updated {updated}.
        </p>
      ) : null}
      {error ? (
        <p className="alert alert-error" role="alert">
          {error === 'invalid'
            ? 'That status change was not valid.'
            : 'We could not save that change. Try again.'}
        </p>
      ) : null}

      <div className="stat-grid">
        <div className="stat">
          <span className="stat-label">Revenue booked</span>
          <span className="stat-value">{formatKes(stats.revenueKes)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Sourcing cost</span>
          <span className="stat-value">{formatKes(stats.sourcingCostKes)}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Gross margin</span>
          <span className="stat-value">
            {formatKes(stats.grossMarginKes)} · {formatPercent(stats.grossMarginPct)}
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Open orders</span>
          <span className="stat-value">{stats.openCount}</span>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <h2>No orders yet</h2>
          <p>
            Orders appear here the moment a customer checks out. Nothing is stored in the browser —
            every order is written to the server.
          </p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Placed</th>
                <th>Customer</th>
                <th className="num">Items</th>
                <th className="num">Total</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.number}>
                  <td>
                    <Link href={`/order/${order.number}`} className="mono">
                      {order.number}
                    </Link>
                    <br />
                    <span className="small muted">
                      {order.delivery.method === 'pickup'
                        ? 'Pickup · Nyali'
                        : `${order.delivery.city}, ${order.delivery.state}`}
                    </span>
                  </td>
                  <td className="small">{formatDate(order.createdAt)}</td>
                  <td className="small">
                    {order.customer.fullName}
                    <br />
                    <span className="muted">{order.customer.phone}</span>
                  </td>
                  <td className="num">{order.totals.itemCount}</td>
                  <td className="num">{formatKes(order.totals.totalKes)}</td>
                  <td>
                    <span className={`pill pill-${order.status}`}>
                      {STATUS_LABELS[order.status] ?? order.status}
                    </span>
                  </td>
                  <td>
                    <form action={setOrderStatus} className="admin-form">
                      <input type="hidden" name="number" value={order.number} />
                      <label className="sr-only" htmlFor={`status-${order.number}`}>
                        New status for {order.number}
                      </label>
                      <select
                        id={`status-${order.number}`}
                        name="status"
                        className="select"
                        defaultValue={order.status}
                      >
                        {ORDER_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                      <input
                        name="note"
                        className="input"
                        placeholder="Note (optional)"
                        maxLength={200}
                      />
                      <button type="submit" className="btn btn-accent btn-sm">
                        Save
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="small muted" style={{ marginTop: 18 }}>
        Margin is estimated from the recorded Alibaba cost at the FX rate in{' '}
        <span className="mono">lib/pricing.js</span>. Treat supplier costs as sample data until each
        supplier is verified.
      </p>
    </div>
  );
}
