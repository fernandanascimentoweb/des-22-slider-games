import React from 'react';
import logo from '../../assets/bi_steam.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <img src={logo} alt="Logo Steam" className="footer-logo" />
    </footer>
  );
};

export default Footer;
