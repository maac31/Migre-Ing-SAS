import React, { useId } from "react";
import { IconChat } from "./Icons.jsx";
import logo from "../assets/logo.png";

const WHATSAPP_URL =
  "https://wa.me/573174005247?text=Hola%20quiero%20cotizar%20un%20trabajo%20o%20consultar%20repuestos.";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });

  // Accesibilidad: mover foco a un heading dentro de la sección (si existe)
  const heading = el.querySelector("h2, h3");
  if (heading) heading.setAttribute("tabindex", "-1");
  if (heading) heading.focus({ preventScroll: true });
}

export default function Header() {
  const menuId = useId();

  return (
    <header className="header" role="banner">
      <div className="container header-inner">
        <a
          className="brand"
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("inicio");
          }}
          aria-label="Ir al inicio"
        >
          <span className="brand-logo">
            <img
              src={logo}
              alt="Logo de Multiservicios Industriales Gómez Reátiga ING SAS"
              className="brand-logo-img"
              loading="eager"
              decoding="async"
            />
          </span>

          <span className="brand-name">
            <strong>Multiservicios Industriales</strong>
            <span>Gómez Reátiga ING SAS</span>
          </span>
        </a>

        {/* Navegación desktop */}
        <nav className="nav" aria-label="Navegación principal">
          <a
            href="#servicios"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("servicios");
            }}
          >
            Servicios
          </a>
          <a
            href="#almacen"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("almacen");
            }}
          >
            Almacén
          </a>
          <a
            href="#trabajos"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("trabajos");
            }}
          >
            Trabajos
          </a>
          <a
            href="#nosotros"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("nosotros");
            }}
          >
            Nosotros
          </a>
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contacto");
            }}
          >
            Contacto
          </a>
        </nav>

        <div className="header-actions">
            {/* CTA principal */}
            <button
                className="btn btn-primary"
                type="button"
                onClick={() => scrollToSection("contacto")}
                aria-label="Cotizar"
                title="Cotizar"
            >
                <span className="btn-text">Cotizar</span>
                <span className="btn-icon" aria-hidden="true">✦</span>
            </button>

            {/* WhatsApp (icon-only en móvil) */}
            <a
                className="btn"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir WhatsApp"
                title="WhatsApp"
            >
                <IconChat size={18} />
                <span className="btn-text">WhatsApp</span>
            </a>

            {/* Menú móvil */}
            <details className="mobile-menu">
                <summary
                className="btn btn-ghost"
                aria-controls={menuId}
                aria-label="Abrir menú"
                title="Menú"
                >
                <span className="btn-text">Menú</span>
                <span className="btn-icon" aria-hidden="true">☰</span>
                </summary>

                <div className="menu-panel card" id={menuId}>
                <a href="#servicios" onClick={(e) => { e.preventDefault(); scrollToSection("servicios"); }}>Servicios</a>
                <a href="#almacen" onClick={(e) => { e.preventDefault(); scrollToSection("almacen"); }}>Almacén</a>
                <a href="#trabajos" onClick={(e) => { e.preventDefault(); scrollToSection("trabajos"); }}>Trabajos</a>
                <a href="#nosotros" onClick={(e) => { e.preventDefault(); scrollToSection("nosotros"); }}>Nosotros</a>
                <a href="#contacto" onClick={(e) => { e.preventDefault(); scrollToSection("contacto"); }}>Contacto</a>
                </div>
            </details>
            
        </div>

      </div>
    </header>
  );
}
