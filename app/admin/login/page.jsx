import Link from 'next/link';

import { login } from '@/app/admin/actions';
import { isAdminConfigured } from '@/lib/admin';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin sign in',
  robots: { index: false, follow: false },
};

const MESSAGES = {
  token: 'That token does not match. Check ADMIN_TOKEN in your environment.',
  config: 'ADMIN_TOKEN is missing or too short (needs 12+ characters). Set it and restart.',
  expired: 'Your session ended. Sign in again.',
};

export default async function AdminLoginPage({ searchParams }) {
  const params = await searchParams;
  const error = typeof params?.error === 'string' ? params.error : '';
  const message = MESSAGES[error];

  return (
    <div className="admin-shell">
      <div className="login">
        <h1>Threadline admin</h1>
        <p className="small muted">
          Dashboard for orders and payment status. Sign in with the owner token.
        </p>

        {!isAdminConfigured() ? (
          <p className="alert alert-error">
            {MESSAGES.config} Copy <span className="mono">.env.example</span> to{' '}
            <span className="mono">.env.local</span> and set a long random token.
          </p>
        ) : null}

        {message && isAdminConfigured() ? (
          <p className="alert alert-error" role="alert">
            {message}
          </p>
        ) : null}

        <form action={login} className="admin-form">
          <div className="field">
            <label htmlFor="token">Admin token</label>
            <input
              id="token"
              name="token"
              type="password"
              className="input"
              autoComplete="current-password"
              required
            />
          </div>
          <button type="submit" className="btn btn-accent btn-block">
            Sign in
          </button>
        </form>

        <p className="small muted" style={{ marginTop: 16 }}>
          <Link href="/">Back to the store</Link>
        </p>
      </div>
    </div>
  );
}
