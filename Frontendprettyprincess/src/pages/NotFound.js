import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="container page">
    <h1>Page not found</h1>
    <p>This page does not exist.</p>
    <Link className="btn-shop" to="/catalog">Shop the catalog</Link>
  </main>
);

export default NotFound;
