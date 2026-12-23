import React from 'react';
import { Link } from 'react-router-dom';
import ProductArt from './ProductArt';
import AddToCart from './AddToCart';
import { formatPrice } from '../data/products';

const ProductCard = ({ product }) => (
  <li className="product-card">
    <Link to={`/product/${product.id}`}>
      <div className="art"><ProductArt id={product.id} /></div>
      <h3>{product.name}</h3>
    </Link>
    <p className="price">{formatPrice(product.price)}</p>
    <AddToCart product={product} />
  </li>
);

export default ProductCard;
