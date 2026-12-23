import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../PrettyPrincess_Logo.png'; // Importez le chemin d'accès vers le logo
import './Home.css';

const Home = () => {
  return (
    <div>
      <header>
        {/* Logo PrettyPrincess */}
        <img src={logo} alt="PrettyPrincess Logo" className="home-logo" />
      </header>
      <div className="home-container">
        <div className="home-content content">
          <h1 className="home-header">Welcome to Pretty Princess</h1>
          <Link to="/catalog">Browse the catalog</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
