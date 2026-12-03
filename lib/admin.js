/**
 * Admin session for the owner dashboard.
 * A single shared token (ADMIN_TOKEN) signs an httpOnly cookie; the raw token
 * is never stored in the browser and never rendered into HTML.
 */

import { createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE = 'threadline_admin';
const SESSION_SUBJECT = 'threadline-admin-v1';

export function adminToken() {
  return String(process.env.ADMIN_TOKEN ?? '').trim();
}

export function isAdminConfigured() {
  const token = adminToken();
  return token.length >= 12 && token !== 'replace-with-a-long-random-token';
}

function sign(token) {
  return createHmac('sha256', token).update(SESSION_SUBJECT).digest('hex');
}

export function createSessionValue() {
  const token = adminToken();
  if (!token) return '';
  return sign(token);
}

export function verifySessionValue(value) {
  const token = adminToken();
  if (!token || !value) return false;

  const expected = sign(token);
  const given = String(value);
  if (given.length !== expected.length) return false;

  try {
    return timingSafeEqual(Buffer.from(given, 'utf8'), Buffer.from(expected, 'utf8'));
  } catch {
    return false;
  }
}

/** Constant-time check of a candidate token typed into the login form. */
export function checkAdminToken(candidate) {
  const token = adminToken();
  if (!token) return false;

  const expected = sign(token);
  const given = sign(String(candidate ?? ''));
  if (given.length !== expected.length) return false;

  try {
    return timingSafeEqual(Buffer.from(given, 'utf8'), Buffer.from(expected, 'utf8'));
  } catch {
    return false;
  }
}

/** Guard for server actions: throws so the caller never renders data. */
export function assertAdmin(sessionValue) {
  if (!isAdminConfigured()) {
    throw new Error('Admin is not configured. Set ADMIN_TOKEN to a long random value.');
  }
  if (!verifySessionValue(sessionValue)) {
    throw new Error('Not authorised.');
  }
}
