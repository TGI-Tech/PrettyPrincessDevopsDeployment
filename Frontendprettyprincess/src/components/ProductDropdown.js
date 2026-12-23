import React from 'react';
import products from '../data/products';

const ProductDropdown = ({ value, onChange }) => {
  return (
    <select aria-label="Product" value={value} onChange={(e) => onChange(e.target.value)}>
      {products.map((product) => (
        <option key={product.id} value={product.id}>{product.name}</option>
      ))}
    </select>
  );
}

export default ProductDropdown;
