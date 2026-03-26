import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Dance Dreamers Website",
      image: "/img/DD.png",
      // category: "Frontend Development",
      // description:
      //   "Sitio web moderno para un estudio de danza con diseño responsive, navegación dinámica y presentación de servicios.",
      // tech: "React · CSS · JavaScript",
      // demo: "#",
      // github: "#",
    },
    {
      title: "Sistema de Control de stock",
      image: "/img/Stockcontrol.png",
      category: "Web Application",
      // description:
      //   "Aplicación web para administración de inventario con interfaz intuitiva, gestión de productos y control de stock.",
      tech: "React · CSS · JavaScript",
      // demo: "#",
      // github: "#",
    },
    {
      // title: "Muy pronto",
      image: "/img/proximamente.png",
      category: "En proceso...",
      // description:
      //   "Nuevo proyecto en proceso para seguir ampliando mis habilidades como desarrollador.",
      // tech: "Próximamente",
      // demo: "#",
      // github: "#",
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-content">
        <div className="projects-text">
          <h2 className="section-title">
            PROYECTOS QUE ME APASIONA
            <br />
            <span className="accent-text">CREAR</span>
          </h2>

          <p className="projects-subtitle">
            Algunos proyectos personales donde aplico mis conocimientos en
            desarrollo web.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <img src={project.image} alt={project.title} />

              <div className="project-info">
                <h4>{project.title}</h4>
                <span className="project-category">{project.category}</span>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">{project.tech}</div>
                {/* 
                <div className="project-actions">
                  <a
                    href={project.demo}
                    className="project-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    VER DEMO
                  </a>

                  <a
                    href={project.github}
                    className="project-btn project-btn-outline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GITHUB
                  </a> */}
                {/* </div> */}
              </div>
            </div>
          ))}
        </div>

        <div className="projects-button">
          <a href="#contact" className="btn-primary">
            TRABAJEMOS JUNTOS
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
