import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import products from '../data/products';
import NotFound from './NotFound';

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  if (!product) return <NotFound />;

  return (
    <div className="content">
      <h1>{product.name}</h1>
      <p>Price: ${product.price}</p>
      <button onClick={() => { addToCart(product.id); navigate('/cart'); }}>Add to cart</button>
    </div>
  );
}

export default ProductDetails;
