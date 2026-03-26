import React from "react";

const Skills = () => {
  const mainSkills = [
    {
      name: "HTML5",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },

    {
      name: "CSS3",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },

    {
      name: "JavaScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },

    {
      name: "React",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },

    {
      name: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },

    {
      name: "Flutter",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">
          MIS <span className="accent-text">HABILIDADES</span>
        </h2>

        <div className="skills-container">
          <div className="skills-grid">
            {mainSkills.map((skill, index) => (
              <div key={index} className="skill-card">
                <img src={skill.icon} alt={skill.name} />

                <div className="skill-overlay">
                  <span>{skill.name}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="experience-card">
            <div className="exp-number">6</div>

            <div className="exp-text">
              <span>Tecnologías</span>

              <span>Que manejo</span>

              <span>Actualmente</span>
            </div>
          </div>
        </div>

        {/* IA */}

        <div className="ai-experience">
          <h3>EXPERIENCIA CON IA</h3>

          <p>
            Experiencia utilizando herramientas de Inteligencia Artificial como
            ChatGPT, Gemini y GitHub Copilot como apoyo en el desarrollo,
            resolución de errores, búsqueda de información técnica y mejora
            continua de mis habilidades como programador.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
