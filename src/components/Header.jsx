import { useState } from "react";
import "./../styles/Header.scss";
import Layout from "./Layout";
import profilePhoto from "../assets/images/profile-photo.jpeg";

const Header = () => {
  const [menuState, setMenuState] = useState('closed');

  const toggleMenuState = () => {
    setMenuState(prev => (prev === "closed" ? "opened" : "closed"));
  };

  const closeMenu = () => {
    setMenuState('closed');
  };

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    closeMenu();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Layout as="header" containerClasses="header">
        <div className="profile-card">
          <img className="profile-card__avatar" src={profilePhoto} alt="Foto de perfil de León Cantillo" />
          <div className="profile-card__info">
            <h3 className="profile-card__name">León Cantillo</h3>
            <h4 className="profile-card__professional-title">Backend Software Developer</h4>
          </div>
        </div>
        <div className="burguer-menu-button">
          <button
            type="button"
            className="burger"
            aria-expanded={menuState === "opened"}
            aria-label={menuState === "opened" ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            onClick={toggleMenuState}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        <nav className={`navbar${menuState === "opened" ? " navbar--menu-opened" : ""}`}>
          <ul className="navbar__list">
            <li className="navbar__item"><a href="#about" className="navbar__link" onClick={(e) => handleNavClick(e, 'about')}>Sobre mí</a></li>
            <li className="navbar__item"><a href="#skills" className="navbar__link" onClick={(e) => handleNavClick(e, 'skills')}>Habilidades</a></li>
            <li className="navbar__item"><a href="#projects" className="navbar__link" onClick={(e) => handleNavClick(e, 'projects')}>Proyectos</a></li>
            <li className="navbar__item"><a href="#contact" className="navbar__link" onClick={(e) => handleNavClick(e, 'contact')}>Contacto</a></li>
          </ul>
        </nav>
      </Layout>
      {menuState === "opened" && <span className="underlay" onClick={closeMenu}></span>}
    </>
  );
};

export default Header;
