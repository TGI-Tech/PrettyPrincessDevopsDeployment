import React from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';

const ShoppingCart = ({ cart, removeFromCart }) => {
  const items = cart.map((id) => products.find((p) => p.id === id));
  const total = items.reduce((sum, p) => sum + p.price, 0);

  if (items.length === 0) {
    return (
      <div className="content">
        <h1>Shopping Cart</h1>
        <p>Your shopping cart is currently empty.</p>
        <Link to="/catalog">Go to the catalog</Link>
      </div>
    );
  }

  return (
    <div className="content">
      <h1>Shopping Cart</h1>
      <ul>
        {items.map((product, index) => (
          <li key={index}>
            {product.name}: ${product.price}
            <button aria-label={`Remove ${product.name}`} onClick={() => removeFromCart(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <p>Total: ${total}</p>
      <Link to="/payment">Go to payment</Link>
    </div>
  );
}

export default ShoppingCart;
