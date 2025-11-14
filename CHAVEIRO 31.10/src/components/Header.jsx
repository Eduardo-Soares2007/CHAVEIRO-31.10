import React, { useState, useEffect } from 'react';
import ThemeSwitch from './ThemeSwitch';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    // Adiciona/remove a classe 'active' no body para controlar o menu mobile
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    // Limpeza ao desmontar
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: "#services", text: "Serviços" },
    { href: "#products", text: "Outros Serviços" },
    { href: "#gallery", text: "Nosso Espaço" },
    { href: "#about", text: "Sobre" },
    { href: "#contact", text: "Contato" },
  ];

  return (
    <>
      <header className="header">
        <div className="container header-container">
          <a href="#" className="logo">
            <i className="fas fa-key logo-icon"></i>
            <span className="logo-text">CHAVEIRO <span>GAMA</span></span>
          </a>
          
          <nav className="nav-desktop">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.text}
              </a>
            ))}
          </nav>
          
          <button 
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} 
            aria-label="Menu" 
            aria-expanded={isMenuOpen}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
        <nav>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="mobile-nav-link" onClick={closeMenu}>
              {link.text}
            </a>
          ))}
        </nav>
      </div>
      
      <ThemeSwitch />
    </>
  );
};

export default Header;
