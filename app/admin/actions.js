'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

import {
  ADMIN_COOKIE,
  checkAdminToken,
  createSessionValue,
  isAdminConfigured,
  verifySessionValue,
} from '@/lib/admin';
import { ORDER_STATUSES, updateOrderStatus } from '@/lib/orders';

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: 60 * 60 * 12,
};

export async function login(formData) {
  if (!isAdminConfigured()) {
    redirect('/admin/login?error=config');
  }

  const candidate = String(formData.get('token') ?? '');
  if (!checkAdminToken(candidate)) {
    redirect('/admin/login?error=token');
  }

  const store = await cookies();
  store.set(ADMIN_COOKIE, createSessionValue(), COOKIE_OPTIONS);
  redirect('/admin');
}

export async function logout() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect('/admin/login');
}

export async function setOrderStatus(formData) {
  const store = await cookies();
  if (!isAdminConfigured()) {
    redirect('/admin/login?error=config');
  }
  if (!verifySessionValue(store.get(ADMIN_COOKIE)?.value)) {
    redirect('/admin/login');
  }

  const number = String(formData.get('number') ?? '').trim();
  const status = String(formData.get('status') ?? '').trim();
  const note = String(formData.get('note') ?? '').slice(0, 200);

  if (!number || !ORDER_STATUSES.includes(status)) {
    redirect('/admin?error=invalid');
  }

  try {
    await updateOrderStatus(number, status, note);
  } catch (error) {
    console.error('setOrderStatus failed', error);
    redirect('/admin?error=update');
  }

  revalidatePath('/admin');
  redirect(`/admin?updated=${encodeURIComponent(number)}`);
}
