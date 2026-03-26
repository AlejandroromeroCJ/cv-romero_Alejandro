import React, { useState } from "react";
import { FaCode } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span className="logo-icon">
            <FaCode />
          </span>
          <span>Ar Studios</span>
        </div>

        <div className={`nav-links ${isOpen ? "active" : ""}`}>
          <a href="#about">SOBRE MI</a>
          <a href="#skills">TECNOLOGÍAS</a>
          <a href="#projects">PROYECTOS</a>
          <a href="#contact" className="contact-btn">
            CONTACTAR →
          </a>
        </div>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
