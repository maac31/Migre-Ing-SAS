import React, { useId, useState } from "react";
import Modal from "./Modal.jsx";

const PERFILES = {
  linkedin: "https://www.linkedin.com/in/miguel-angel-amaya-cardenas-378a9a213/",
  github: "https://github.com/maac31",
};

const PROYECTOS = [
  {
    nombre: "Gestión de Servicios",
    descripcion: "Aplicación para gestión y control de servicios. Enfoque en organización y flujo operativo.",
    url: "https://github.com/maac31/GestionServicios",
  },
  {
    nombre: "Consumo Tipo SaaS",
    descripcion: "Consumo de servicios tipo SaaS y flujo de integración (frontend/back).",
    url: "https://github.com/maac31/ConsumoTipoSaas",
  },
  {
    nombre: "Espezia",
    descripcion: "Proyecto fullstack enfocado en estructura, buenas prácticas y base para evolución.",
    url: "https://github.com/maac31/Espezia",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [open, setOpen] = useState(false);
  const titleId = useId();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer-row">
        <div>
          <strong style={{ display: "block", color: "rgba(0,0,0,0.90)" }}>
            Multiservicios Industriales Gómez Reátiga ING SAS
          </strong>
          <span className="hint">Aviso: disponibilidad de repuestos sujeta a inventario.</span>
        </div>

        <div className="footer-links" aria-label="Enlaces del footer">
          <a href="#servicios">Servicios</a>
          <a href="#almacen">Almacén</a>
          <a href="#trabajos">Trabajos</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="footer-copy">
          <span className="hint">© {year} — Derechos reservados.</span>
          <span className="footer-credit">
            {" "}
            · Desarrollado por{" "}
            <button
              type="button"
              className="footer-credit-link"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              Miguel Ángel Amaya Cárdenas
            </button>
          </span>
        </div>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} titleId={titleId}>
        <div className="modal-content">
          <header className="modal-header">
            <div>
              <div className="kicker">Perfil profesional</div>
              <h2 className="modal-title" id={titleId}>
                Miguel Ángel Amaya Cárdenas
              </h2>
              <p className="small">
                <strong>Desarrollador de Software / Full Stack</strong> · Colombia
              </p>
            </div>

            {/* Foto real desde /public/foto.png */}
            <div className="profile-photo" aria-label="Foto de perfil">
              <img
                src="/foto.png"
                alt="Foto de Miguel Ángel Amaya Cárdenas"
                className="profile-photo-img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </header>

          <section className="modal-section" aria-label="Tecnologías principales">
            <h3 className="modal-subtitle">Tecnologías principales</h3>
            <ul className="list">
              <li>React / Vite · JavaScript</li>
              <li>Angular · HTML · CSS</li>
              <li>Node.js · .NET (APIs)</li>
              <li>MySQL · SQL · Integraciones</li>
            </ul>
          </section>

          <section className="modal-section" aria-label="Experiencia resumida">
            <h3 className="modal-subtitle">Experiencia resumida</h3>
            <ul className="list">
              <li>Desarrollo de landing pages rápidas, responsive y orientadas a conversión.</li>
              <li>Aplicaciones web con componentes reutilizables y UI accesible.</li>
              <li>APIs REST, autenticación, manejo de errores y buenas prácticas.</li>
              <li>Integración con bases de datos y optimización de rendimiento.</li>
              <li>Soporte, mantenimiento evolutivo y mejoras continuas.</li>
            </ul>
          </section>

          <section className="modal-section" aria-label="Proyectos destacados">
            <h3 className="modal-subtitle">Proyectos destacados</h3>

            <div className="projects">
              {PROYECTOS.map((p) => (
                <div className="project-card" key={p.url}>
                  <strong>{p.nombre}</strong>
                  <p className="small">{p.descripcion}</p>
                  <a
                    className="project-link"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir proyecto ${p.nombre} en GitHub`}
                  >
                    Ver en GitHub
                  </a>
                </div>
              ))}
            </div>

            <div className="cv-actions" aria-label="Acciones del CV">
              {/* Ajusta si tu PDF tiene otro nombre */}
              <a
                className="btn btn-primary"
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver CV en PDF"
              >
                Ver / Descargar CV (PDF)
              </a>

              <span className="hint">Se abre en una nueva pestaña.</span>
            </div>
          </section>

          <section className="modal-section" aria-label="Servicios">
            <h3 className="modal-subtitle">Servicios</h3>
            <p className="small">
              Desarrollo soluciones web modernas orientadas a resultados: desde landing pages profesionales hasta
              aplicaciones web completas. Implemento APIs y backend (Node/.NET), integraciones con bases de datos,
              optimización de rendimiento, mantenimiento, soporte y automatización de procesos. Trabajo con enfoque
              comercial, comunicación clara y entregables listos para producción.
            </p>

            <ul className="list" style={{ marginTop: 10 }}>
              <li>Desarrollo de páginas web y landing pages</li>
              <li>Desarrollo de aplicaciones web</li>
              <li>APIs y backend (Node/.NET)</li>
              <li>Integraciones con bases de datos</li>
              <li>Optimización, mantenimiento y soporte</li>
              <li>Automatización y soluciones a medida</li>
            </ul>
          </section>

          <section className="modal-section" aria-label="Perfiles profesionales">
            <h3 className="modal-subtitle">Mis perfiles</h3>
            <div className="profile-links">
              <a
                className="btn"
                href={PERFILES.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir LinkedIn"
              >
                LinkedIn
              </a>

              <a
                className="btn"
                href={PERFILES.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir GitHub"
              >
                GitHub
              </a>
            </div>

            <p className="modal-love">
              Para Ángela Sofía Gómez Reátiga: gracias por ser mi apoyo y mi calma en cada paso.
            </p>
          </section>
        </div>
      </Modal>
    </footer>
  );
}
