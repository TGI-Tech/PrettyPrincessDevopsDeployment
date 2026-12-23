import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../PrettyPrincess_Logo.png';
import ProductCard from '../components/ProductCard';
import { findProduct } from '../data/products';

const featured = ['bag', 'perfume', 'watch', 'hat'].map(findProduct);

const Home = () => (
  <main>
    <div className="hero">
      <h1><img src={logo} alt="Pretty Princess" /></h1>
      <p>Bags, jewellery, beauty and accessories.</p>
      <Link className="btn-shop btn-yellow" to="/catalog">Shop the catalog</Link>
    </div>
    <div className="container page">
      <h2>Featured</h2>
      <ul className="product-grid">
        {featured.map((p) => <ProductCard key={p.id} product={p} />)}
      </ul>
    </div>
  </main>
);

export default Home;
