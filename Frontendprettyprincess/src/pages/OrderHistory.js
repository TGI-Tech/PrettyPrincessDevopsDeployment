import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

const OrderHistory = () => {
  const { orders } = useCart();
  return (
    <main className="container page">
      <h1>Your orders</h1>
      {orders.length === 0 ? (
        <>
          <p>You have no orders yet.</p>
          <Link className="btn-shop" to="/catalog">Shop the catalog</Link>
        </>
      ) : (
        <>
          <p>Demo orders are saved only in this browser.</p>
          <ul className="cart-list">
            {orders.map((o) => (
              <li key={o.number}>
                <span>
                  <strong>{o.number}</strong><br />
                  {new Date(o.date).toLocaleDateString('en-CA')}: {o.items.map((i) => `${i.name} × ${i.quantity}`).join(', ')}
                </span>
                <span className="price">{formatPrice(o.total)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
};

export default OrderHistory;
