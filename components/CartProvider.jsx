'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { addLine, cartKey, countItems, removeLine, setLineQty } from '@/lib/cart';

const STORAGE_KEY = 'threadline_cart_v1';

const CartContext = createContext(null);

function readStoredLines() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(readStoredLines());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Private mode or a full quota: the cart still works for this page view.
    }
  }, [lines, ready]);

  const add = useCallback((line) => {
    setLines((current) => addLine(current, line));
  }, []);

  const setQty = useCallback((key, qty) => {
    setLines((current) => setLineQty(current, key, qty));
  }, []);

  const remove = useCallback((key) => {
    setLines((current) => removeLine(current, key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({
      lines,
      ready,
      count: countItems(lines),
      keyFor: cartKey,
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, ready, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside a CartProvider');
  return context;
}
