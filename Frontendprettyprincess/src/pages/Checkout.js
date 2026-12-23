import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

const Checkout = () => {
  const { items, total, placeOrder } = useCart();
  const [order, setOrder] = useState(null);

  if (order) {
    return (
      <main className="container page">
        <h1>Demo order placed</h1>
        <p>Order {order.number}, total {formatPrice(order.total)}. No payment was taken and nothing will be shipped.</p>
        <Link className="btn-shop" to="/orders">See your orders</Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="container page">
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <Link className="btn-shop" to="/catalog">Shop the catalog</Link>
      </main>
    );
  }

  return (
    <main className="container page">
      <h1>Checkout</h1>
      <p>This is a demo, so no payment or personal details are needed.</p>
      <ul className="cart-list">
        {items.map(({ product, quantity }) => (
          <li key={product.id}>
            <span>{product.name} × {quantity}</span>
            <span className="price">{formatPrice(product.price * quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="total">Total: {formatPrice(total)}</p>
      <button type="button" className="btn-shop" onClick={() => setOrder(placeOrder())}>Place demo order</button>
    </main>
  );
};

export default Checkout;
