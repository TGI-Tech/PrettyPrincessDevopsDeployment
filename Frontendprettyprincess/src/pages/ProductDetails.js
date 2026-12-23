import React from 'react';
import { Link, useParams } from 'react-router-dom';
import AddToCart from '../components/AddToCart';
import ProductArt from '../components/ProductArt';
import NotFound from './NotFound';
import { findProduct, formatPrice } from '../data/products';

const ProductDetails = () => {
  const { id } = useParams();
  const product = findProduct(id);
  if (!product) return <NotFound />;

  return (
    <main className="container page">
      <p><Link to="/catalog">Back to catalog</Link></p>
      <div className="details">
        <div className="art"><ProductArt id={product.id} /></div>
        <div>
          <h1>{product.name}</h1>
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <AddToCart product={product} />
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
