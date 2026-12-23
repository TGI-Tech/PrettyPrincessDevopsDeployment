import React from 'react';
import { MAX_QUANTITY, useCart } from '../context/CartContext';

const AddToCart = ({ product }) => {
  const { items, addToCart } = useCart();
  const quantity = items.find((i) => i.product.id === product.id)?.quantity || 0;
  return (
    <button
      type="button"
      className="btn-shop"
      onClick={() => addToCart(product.id)}
      disabled={quantity >= MAX_QUANTITY}
      aria-label={`Add ${product.name} to cart${quantity ? `, ${quantity} in cart` : ''}`}
    >
      Add to cart{quantity > 0 && ` (${quantity})`}
    </button>
  );
};

export default AddToCart;
