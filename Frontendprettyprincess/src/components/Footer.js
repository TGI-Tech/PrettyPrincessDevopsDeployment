import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container">
        <p className="footer-text mb-0">
          &copy; 2024 PrettyPrincess Ecommerce. All rights reserved. | 
          <a href="#" className="footer-link"> Terms of Service</a> | 
          <a href="#" className="footer-link"> Privacy Policy</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
