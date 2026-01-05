
import React from 'react';
import logo from '../PrettyPrincess_Logo.png'; // Importez le chemin d'accès vers le logo

const Home = () => {
  return (
    <div>
      <header>
        {/* Logo PrettyPrincess */}
        <img src={logo} alt="PrettyPrincess Logo" style={{ position: 'absolute', top: '10px', right: '10px', width: '100px' }} />
      </header>
      {/* Autre contenu de la page Home */}
    </div>
  );
}

export default Home;
