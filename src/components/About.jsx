import React from "react";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="floating-images">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=150&h=150&fit=crop"
          alt="código"
          className="float-img img-1"
        />
        <img
          src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=150&h=150&fit=crop"
          alt="diseño"
          className="float-img img-2"
        />
        <img
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=150&h=150&fit=crop"
          alt="laptop"
          className="float-img img-3"
        />
      </div>

      <div className="about-content">
        <h2 className="section-title">
          ¿QUIÉN <span className="accent-text">SOY?</span>
        </h2>

        <div className="about-text">
          <p>
            Soy desarrollador web enfocado en frontend con experiencia en HTML,
            CSS, JavaScript y React. También tengo conocimientos en Node.js y
            Flutter, y continúo ampliando mis habilidades a través de proyectos
            personales.
          </p>

          <p>
            La programación es mi pasión y me encuentro en constante aprendizaje
            para mejorar mis habilidades y mantenerme actualizado con las
            tecnologías modernas del desarrollo web.
          </p>

          <p>
            En mi tiempo libre me gusta investigar nuevas tecnologías, resolver
            desafíos de programación y seguir aprendiendo sobre desarrollo de
            software.
          </p>
        </div>

        {/* <a href="#projects" className="btn-outline">
          VER MIS PROYECTOS
        </a> */}
      </div>
    </section>
  );
};

export default About;
