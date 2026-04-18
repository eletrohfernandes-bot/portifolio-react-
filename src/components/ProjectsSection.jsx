import React from 'react';

const meusProjetos = [
  { id: 1, nome: "Sistema de Gestão", descricao: "Plataforma para gerenciamento de usuários e tarefas.", tecnologias: "React, Node.js" },
  { id: 2, nome: "MyLoadLog", descricao: "App mobile para logística e rastreamento de tempo.", tecnologias: "React Native" },
  { id: 3, nome: "Página de Captura", descricao: "Landing page otimizada para conversão de leads.", tecnologias: "HTML, CSS, JS" }
];

function ProjectsSection() {
  return (
    <section>
      <h2 style={{ borderBottom: '2px solid #646cff', display: 'inline-block', paddingBottom: '5px', marginBottom: '20px' }}>
        Projetos em Destaque
      </h2>
      <div className="projects-grid">
        {meusProjetos.map((projeto) => (
          <div key={projeto.id} className="project-card">
            <h3>{projeto.nome}</h3>
            <p>{projeto.descricao}</p>
            <span className="tech-tag">{projeto.tecnologias}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;