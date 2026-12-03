import assert from 'node:assert/strict';
import test from 'node:test';

const {
  ADMIN_COOKIE,
  assertAdmin,
  checkAdminToken,
  createSessionValue,
  isAdminConfigured,
  verifySessionValue,
} = await import('../lib/admin.js');

const TOKEN = 'a-long-random-owner-token-123';

function withToken(token, fn) {
  const previous = process.env.ADMIN_TOKEN;
  process.env.ADMIN_TOKEN = token;
  try {
    return fn();
  } finally {
    if (previous === undefined) delete process.env.ADMIN_TOKEN;
    else process.env.ADMIN_TOKEN = previous;
  }
}

test('admin is unconfigured without a token', () => {
  withToken('', () => {
    assert.equal(isAdminConfigured(), false);
    assert.equal(checkAdminToken(''), false);
    assert.equal(createSessionValue(), '');
    assert.throws(() => assertAdmin('anything'), /not configured/i);
  });
});

test('short and placeholder tokens are rejected as configuration', () => {
  withToken('short', () => assert.equal(isAdminConfigured(), false));
  withToken('replace-with-a-long-random-token', () => assert.equal(isAdminConfigured(), false));
});

test('a long token configures admin', () => {
  withToken(TOKEN, () => assert.equal(isAdminConfigured(), true));
});

test('the token check only accepts the configured token', () => {
  withToken(TOKEN, () => {
    assert.equal(checkAdminToken(TOKEN), true);
    assert.equal(checkAdminToken('a-long-random-owner-token-124'), false);
    assert.equal(checkAdminToken(''), false);
  });
});

test('session values are stable and verify only against the configured token', () => {
  const session = withToken(TOKEN, () => createSessionValue());
  assert.match(session, /^[a-f0-9]{64}$/);
  assert.equal(withToken(TOKEN, () => createSessionValue()), session);

  withToken(TOKEN, () => {
    assert.equal(verifySessionValue(session), true);
    assert.equal(verifySessionValue('deadbeef'), false);
    assert.equal(verifySessionValue(undefined), false);
    assert.doesNotThrow(() => assertAdmin(session));
    assert.throws(() => assertAdmin('deadbeef'), /not authorised/i);
  });

  withToken('a-different-owner-token-456', () => assert.equal(verifySessionValue(session), false));
});

test('session verification fails closed when no token is configured', () => {
  withToken('', () => {
    assert.equal(verifySessionValue('anything'), false);
    assert.equal(createSessionValue(), '');
  });
});

test('the admin cookie name is stable', () => {
  assert.equal(ADMIN_COOKIE, 'threadline_admin');
});
