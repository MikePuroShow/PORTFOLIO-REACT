import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState({});

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleSections((prev) => ({
            ...prev,
            [entry.target.id]: true,
          }));
        }
      });
    }, observerOptions);

    document.querySelectorAll('section').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-char">M</span>
            <span className="logo-char" style={{ color: 'var(--cyan)' }}>Á</span>
            <span className="logo-char">S</span>
          </div>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            <li><button onClick={() => scrollToSection('hero')} className="nav-btn">Inicio</button></li>
            <li><button onClick={() => scrollToSection('about')} className="nav-btn">Sobre mí</button></li>
            <li><button onClick={() => scrollToSection('skills')} className="nav-btn">Skills</button></li>
            <li><button onClick={() => scrollToSection('experience')} className="nav-btn">Experiencia</button></li>
            <li><button onClick={() => scrollToSection('projects')} className="nav-btn">Proyectos</button></li>
            <li><button onClick={() => scrollToSection('education')} className="nav-btn">Educación</button></li>
            <li><button onClick={() => scrollToSection('contact')} className="nav-btn">Contacto</button></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className={`hero fade-in ${visibleSections.hero ? 'visible' : ''}`}>
        <div className="hero-content">
          <h1>Miguel Ángel Solís</h1>
          <p className="subtitle">Backend Developer • Java • Spring Boot • MongoDB</p>
          <p className="years">3+ años de experiencia</p>
          <div className="cta-buttons">
            <a href="https://github.com/MikePuroShow" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/miguel-%C3%A1ngel-sol%C3%ADs-mu%C3%B1oz-b1302b238/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`about fade-in ${visibleSections.about ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Sobre mí</h2>
          <div className="about-content">
            <p>
              Soy un desarrollador backend especializado en sistemas de misión crítica con Java y Spring Boot.
              Con 3+ años de experiencia, me enfoco en arquitecturas escalables, procesamiento de datos masivos
              y aplicaciones financieras complejas.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              Actualmente trabajo en BBVA Technology en el desarrollo del Motor IFRS9, gestionando millones
              de registros en pipelines batch de alto rendimiento. Mi pasión es escribir código robusto,
              testeable y mantenible.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`skills fade-in ${visibleSections.skills ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <SkillCard category="Lenguajes" skills={['Java 11/17', 'Python', 'SQL']} />
            <SkillCard category="Frameworks" skills={['Spring Boot', 'Spring Batch', 'Jakarta EE']} />
            <SkillCard category="Bases de Datos" skills={['MongoDB', 'PostgreSQL', 'SQL Server']} />
            <SkillCard category="Testing" skills={['JUnit 5', 'Mockito', 'JaCoCo']} />
            <SkillCard category="DevOps" skills={['Docker', 'Git', 'Maven']} />
            <SkillCard category="Otras" skills={['REST APIs', 'JWT', 'Spring Security', 'APX', 'ASO', 'Control-M']} />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`experience fade-in ${visibleSections.experience ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Experiencia Profesional</h2>
          <div className="timeline">
            <ExperienceItem
              company="BBVA Technology"
              position="Desarrollador de Software"
              duration="Noviembre 2024 — Actualidad"
              description="Desarrollo del Motor IFRS9 normativa, resolución de vulnerabilidades, procesamiento de lotes críticos con APX Batch. Gestión de millones de registros de datos financieros."
              location="Madrid, España"
            />
            <ExperienceItem
              company="Ibermática"
              position="Desarrollador Java APX/ASO"
              duration="Septiembre 2023 — Noviembre 2024"
              description="Arquitectura y desarrollo del Sistema de Admisión de Riesgo Crediticio para BBVA. Implementación de APIs REST, gestión de datos sensibles, integración con sistemas legacy."
              location="Valladolid, España"
            />
            <ExperienceItem
              company="Ibermática"
              position="Becario Junior"
              duration="Marzo 2023 — Junio 2023"
              description="Formación en desarrollo Java y plataforma APX. Primeras contribuciones a proyectos de crédito."
              location="Valladolid, España"
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`projects fade-in ${visibleSections.projects ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Proyectos Destacados</h2>
          <div className="projects-grid">
            <ProjectCard
              title="Motor Provisiones IFRS9"
              description="Sistema de cálculo de provisiones para regulación financiera. Procesa +10M registros por ejecución con Spring Batch."
              tech={['Spring Batch', 'MongoDB', 'Java 17', 'Docker']}
              highlights={['10M+ registros/ejecución', 'Pipeline optimizado', 'Auditoria completa']}
            />
            <ProjectCard
              title="Sistema Admisión Riesgo Crediticio"
              description="Plataforma integral para evaluación automática de solicitudes de crédito. Integración con sistemas legacy mediante APX y ASO."
              tech={['APX', 'ASO', 'REST API', 'SQL Server']}
              highlights={['APIs de alto rendimiento', 'Gestión de datos sensibles', 'Control-M scheduling']}
            />
            <ProjectCard
              title="API REST Segura con JWT"
              description="Arquitectura moderna de autenticación y autorización. Implementación de mejor prácticas en seguridad."
              tech={['Java 17', 'Spring Boot 3', 'JWT', 'PostgreSQL', 'JUnit5']}
              highlights={['Autenticación JWT', 'Cobertura 85%+ tests', 'Documentación OpenAPI']}
            />
            <ProjectCard
              title="Wikipedia IFRS9 RAG"
              description="Sistema de Retrieval-Augmented Generation para consultas sobre normativa IFRS9. Chatbot inteligente con embeddings."
              tech={['Python', 'LlamaIndex', 'Ollama', 'Streamlit']}
              highlights={['IA local', 'Embeddings nomic', 'Interfaz interactiva']}
            />
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className={`education fade-in ${visibleSections.education ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Educación & Certificaciones</h2>
          
          <div className="education-block">
            <h3>Educación Formal</h3>
            <div className="education-items">
              <EducationItem
                title="Grado en Ciberseguridad"
                institution="CIDEAD (Educación a Distancia)"
                duration="2025 — 2026"
                details="En curso. Especialización en seguridad defensiva y ofensiva."
              />
              <EducationItem
                title="Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Multiplataforma"
                institution="Instituto Donoso Cortés"
                duration="2021 — 2023"
                details="Nota media: 7.85/10. Fundamentos en programación, SQL, desarrollo web."
              />
            </div>
          </div>

          <div className="education-block">
            <h3>Certificaciones Profesionales</h3>
            <div className="cert-grid">
              <CertCard title="APX Developer" issuer="BBVA" date="2024" />
              <CertCard title="ASO Developer" issuer="BBVA" date="2024" />
              <CertCard title="LRBA" issuer="BBVA" date="2024" />
              <CertCard title="Spring Batch Masterclass" issuer="OpenWebinars" date="2023" />
              <CertCard title="JUnit 5 Testing" issuer="Udemy" date="2023" />
              <CertCard title="Spring Core 5" issuer="Oracle/Pivotal" date="2023" />
              <CertCard title="Mockito Testing" issuer="Pluralsight" date="2023" />
              <CertCard title="Jakarta EE Essentials" issuer="Oracle" date="2023" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`contact fade-in ${visibleSections.contact ? 'visible' : ''}`}>
        <div className="container">
          <h2 className="section-title">Conecta Conmigo</h2>
          <p className="contact-intro">
            ¿Tienes una oportunidad interesante o simplemente quieres charlar sobre tecnología? Contacta conmigo.
          </p>
          <div className="contact-links">
            <a href="https://www.linkedin.com/in/miguel-%C3%A1ngel-sol%C3%ADs-mu%C3%B1oz-b1302b238/" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="icon">in</span> LinkedIn
            </a>
            <a href="https://github.com/MikePuroShow" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="icon">⚙</span> GitHub
            </a>
            <a href="mailto:miguel@example.com" className="contact-link">
              <span className="icon">✉</span> Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2024 Miguel Ángel Solís. Crafted with React + Vite.</p>
          <div className="footer-links">
            <a href="https://github.com/MikePuroShow" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/miguel-%C3%A1ngel-sol%C3%ADs-mu%C3%B1oz-b1302b238/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Component: Skill Card
function SkillCard({ category, skills }) {
  return (
    <div className="skill-card">
      <h3>{category}</h3>
      <div className="skills-list">
        {skills.map((skill, i) => (
          <span key={i} className="skill-tag">{skill}</span>
        ))}
      </div>
    </div>
  );
}

// Component: Experience Item
function ExperienceItem({ company, position, duration, description, location }) {
  return (
    <div className="experience-item">
      <div className="exp-header">
        <h3>{position}</h3>
        <span className="company">{company}</span>
      </div>
      <p className="duration">{duration} • {location}</p>
      <p className="description">{description}</p>
    </div>
  );
}

// Component: Project Card
function ProjectCard({ title, description, tech, highlights }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p className="project-description">{description}</p>
      <div className="project-tech">
        {tech.map((t, i) => (
          <span key={i} className="tech-badge">{t}</span>
        ))}
      </div>
      <ul className="project-highlights">
        {highlights.map((h, i) => (
          <li key={i}>✓ {h}</li>
        ))}
      </ul>
    </div>
  );
}

// Component: Education Item
function EducationItem({ title, institution, duration, details }) {
  return (
    <div className="education-item">
      <h4>{title}</h4>
      <p className="institution">{institution} • {duration}</p>
      <p className="details">{details}</p>
    </div>
  );
}

// Component: Certification Card
function CertCard({ title, issuer, date }) {
  return (
    <div className="cert-card">
      <div className="cert-icon">✓</div>
      <h4>{title}</h4>
      <p>{issuer} — {date}</p>
    </div>
  );
}
