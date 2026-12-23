import React from 'react';
import { Link } from 'react-router-dom';
import { MAX_QUANTITY, useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

const ShoppingCart = () => {
  const { items, total, setQuantity } = useCart();

  if (items.length === 0) {
    return (
      <main className="container page">
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link className="btn-shop" to="/catalog">Shop the catalog</Link>
      </main>
    );
  }

  return (
    <main className="container page">
      <h1>Your cart</h1>
      <ul className="cart-list">
        {items.map(({ product, quantity }) => (
          <li key={product.id}>
            <Link to={`/product/${product.id}`}>{product.name}</Link>
            <label>
              Quantity
              <select
                aria-label={`Quantity of ${product.name}`}
                value={quantity}
                onChange={(e) => setQuantity(product.id, Number(e.target.value))}
              >
                {Array.from({ length: MAX_QUANTITY }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
              </select>
            </label>
            <span className="price">{formatPrice(product.price * quantity)}</span>
            <button type="button" className="btn-link-shop" aria-label={`Remove ${product.name}`} onClick={() => setQuantity(product.id, 0)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p className="total">Total: {formatPrice(total)}</p>
      <Link className="btn-shop" to="/checkout">Check out</Link>
    </main>
  );
};

export default ShoppingCart;
