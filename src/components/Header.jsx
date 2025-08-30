import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo"><Link to="/">JR Advocacia</Link></h1>
        <nav className="main-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/sobre" className="nav-link">Sobre</Link>
          <Link to="/advogados" className="nav-link">Advogados</Link>
          <Link to="/trabalhe-conosco" className="nav-link">Trabalhe Conosco</Link>
          <Link to="/contato" className="nav-link">Contato</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;