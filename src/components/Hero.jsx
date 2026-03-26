import React from "react";
import foto from "./imgs/perfil.png";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <h1>
            Hola, soy <span className="accent-text">Alejandro Romero</span>
          </h1>

          <h2>Desarrollador Front-End</h2>

          <div className="review-card">
            <div className="card-header">
              <span className="rating">Desarrollador en formación</span>
            </div>

            <p>
              Apasionado por el desarrollo web moderno con React y Node.js.
              Actualmente construyendo proyectos personales para mejorar mis
              habilidades y prepararme para mi primera oportunidad profesional.
            </p>
          </div>
        </div>

        <div className="hero-image-container">
          <div className="image-bg"></div>

          <img src={foto} alt="Alejandro" className="hero-image" />
        </div>

        <div className="expertise-card">
          <h3>MIS HABILIDADES</h3>

          <div className="skill-bar">
            <span>BACKEND</span>
            <div className="progress-bar">
              <div className="progress-track">
                <div className="progress" style={{ width: "20%" }}></div>
              </div>
              <span>20%</span>
            </div>
          </div>

          <div className="skill-bar">
            <span>BASES DE DATOS</span>
            <div className="progress-bar">
              <div className="progress-track">
                <div className="progress" style={{ width: "25%" }}></div>
              </div>
              <span>25%</span>
            </div>
          </div>

          <div className="skill-bar">
            <span>FRONTEND</span>
            <div className="progress-bar">
              <div className="progress-track">
                <div className="progress" style={{ width: "80%" }}></div>
              </div>
              <span>80%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
