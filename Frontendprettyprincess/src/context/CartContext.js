import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { findProduct } from '../data/products';

const CartContext = createContext(null);
export const MAX_QUANTITY = 10;

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be blocked; the shop still works until the page is closed.
  }
};

export const CartProvider = ({ children }) => {
  // The cart maps product id to quantity, for example { bag: 2 }.
  const [cart, setCart] = useState(() => load('pp-cart', {}));
  const [orders, setOrders] = useState(() => load('pp-orders', []));

  useEffect(() => save('pp-cart', cart), [cart]);
  useEffect(() => save('pp-orders', orders), [orders]);

  const value = useMemo(() => {
    const items = Object.entries(cart)
      .map(([id, quantity]) => ({ product: findProduct(id), quantity }))
      .filter((item) => item.product);
    const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    const count = items.reduce((sum, i) => sum + i.quantity, 0);

    const setQuantity = (id, quantity) =>
      setCart((current) => {
        const next = { ...current };
        if (quantity > 0) next[id] = Math.min(quantity, MAX_QUANTITY);
        else delete next[id];
        return next;
      });

    const addToCart = (id) =>
      setCart((current) => ({ ...current, [id]: Math.min((current[id] || 0) + 1, MAX_QUANTITY) }));

    const placeOrder = () => {
      const order = {
        number: `PP-${Date.now()}`,
        date: new Date().toISOString(),
        items: items.map(({ product, quantity }) => ({ id: product.id, name: product.name, quantity })),
        total,
      };
      setOrders((current) => [order, ...current]);
      setCart({});
      return order;
    };

    return { items, total, count, orders, addToCart, setQuantity, placeOrder };
  }, [cart, orders]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
