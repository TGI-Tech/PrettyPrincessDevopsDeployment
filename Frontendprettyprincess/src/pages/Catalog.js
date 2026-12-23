import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/products';

const Catalog = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const text = query.trim().toLowerCase();
  const results = products.filter(
    (p) =>
      (category === 'All' || p.category === category) &&
      `${p.name} ${p.description}`.toLowerCase().includes(text)
  );

  return (
    <main className="container page">
      <h1>Catalog</h1>
      <div className="filters">
        <label>
          Search
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label>
          Category
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <p role="status">{results.length} {results.length === 1 ? 'product' : 'products'}</p>
      </div>
      {results.length > 0 ? (
        <ul className="product-grid">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </ul>
      ) : (
        <p>No products match. Try another word or category.</p>
      )}
    </main>
  );
};

export default Catalog;
