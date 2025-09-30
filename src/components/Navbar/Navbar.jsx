// src/components/Navbar/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { HgroupNegro } from '../../assets/images/logo';
import './Navbar.scss';

 const handleLogoClick = () => {
    // Abrir en nueva pestaña
    window.open('https://hgroup.consulting/', '_blank', 'noopener,noreferrer');
  };

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // GSAP animation for navbar appearance
    gsap.fromTo('.navbar',
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };
 const handleLogoClick = () => {
    // Abrir en nueva pestaña
    window.open('https://hgroup.consulting/', '_blank', 'noopener,noreferrer');
  };
  return (
    <nav className="navbar">
      <div className="navbar__container container">
        <div className="navbar__logo" onClick={handleLogoClick}>
          <img src={HgroupNegro} alt="H Group" />
        </div>
        
        <ul className={`navbar__menu ${isMobileMenuOpen ? 'navbar__menu--open' : ''}`}>
          <li className="navbar__menu-item">
            <a onClick={() => scrollToSection('servicios')}>SERVICIOS</a>
          </li>
          <li className="navbar__menu-item">
            <a onClick={() => scrollToSection('plataformas')}>PLATAFORMAS</a>
          </li>
          <li className="navbar__menu-item">
            <a onClick={() => scrollToSection('proyectos')}>PROYECTOS</a>
          </li>
          <li className="navbar__menu-item">
            <a onClick={() => scrollToSection('contacto')}>CONTACTO</a>
          </li>
        </ul>

        <div className="navbar__actions">
          <button 
            className={`navbar__hamburger ${isMobileMenuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;