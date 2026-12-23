import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductDropdown from '../components/ProductDropdown';
import products from '../data/products';

const Catalog = ({ addToCart }) => {
  const [selected, setSelected] = useState('bag');
  const [message, setMessage] = useState('');
  const product = products.find((p) => p.id === selected);

  const handleAdd = () => {
    addToCart(product.id);
    setMessage(`${product.name} added to your cart.`);
  };

  return (
    <div className="content">
      <h1>Catalog</h1>
      <p>Browse our wide selection of products.</p>
      <ProductDropdown value={selected} onChange={(id) => { setSelected(id); setMessage(''); }} />
      <p>
        <Link to={`/product/${product.id}`}>{product.name}</Link>: ${product.price}
      </p>
      <button onClick={handleAdd}>Add to cart</button>
      <p role="status">{message}</p>
    </div>
  );
}

export default Catalog;
