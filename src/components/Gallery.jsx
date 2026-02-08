import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import trabajosData from "../data/trabajos.json";
import { IconGear, IconWrench, IconBolt } from "./Icons.jsx";

/**
 * Gallery refactor:
 * - Datos en JSON (src/data/trabajos.json)
 * - Imágenes desde /public/galeria/* (rutas tipo "/galeria/xxx.png")
 * - Filtros por categoría dinámicos (incluye "Todo")
 * - Cards accesibles (button) abren modal accesible
 * - Modal sin librerías: overlay, ESC, click fuera, bloquear scroll, focus management
 * - Mantiene fallback si imagen no carga: "gallery-shot-fallback"
 */

function iconoPorCategoria(cat) {
  if (cat === "Torno") return IconGear;
  if (cat === "Soldadura") return IconWrench;
  return IconBolt;
}

/* Utilidad: obtener elementos focuseables dentro del contenedor (para focus trap) */
function getFocusableElements(container) {
  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
  ];
  const nodes = container.querySelectorAll(selectors.join(","));
  return Array.from(nodes).filter((el) => {
    const style = window.getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden";
  });
}

export default function Gallery() {
  const [categoria, setCategoria] = useState("Todo");
  const [seleccionado, setSeleccionado] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const titleId = useId();

  // Referencias para accesibilidad/foco
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  // Categorías dinámicas + "Todo"
  const categorias = useMemo(() => {
    const set = new Set();
    (trabajosData || []).forEach((t) => set.add(t.categoria));
    return ["Todo", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, []);

  // Filtro con useMemo (mantener)
  const lista = useMemo(() => {
    if (!Array.isArray(trabajosData)) return [];
    if (categoria === "Todo") return trabajosData;
    return trabajosData.filter((t) => t.categoria === categoria);
  }, [categoria]);

  function abrirModal(trabajo, triggerEl) {
    lastTriggerRef.current = triggerEl || null;
    setSeleccionado(trabajo);
    setModalOpen(true);
  }

  function cerrarModal() {
    setModalOpen(false);
  }

  // Bloquear scroll + manejar ESC + focus trap + restaurar foco
  useEffect(() => {
    if (!modalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Foco al botón cerrar al abrir
    const t = setTimeout(() => {
      if (closeBtnRef.current) closeBtnRef.current.focus();
    }, 0);

    function onKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        cerrarModal();
        return;
      }

      if (e.key === "Tab") {
        const dialog = modalRef.current;
        if (!dialog) return;

        const focusables = getFocusableElements(dialog);
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;

      // Restaurar foco al card que abrió el modal
      if (lastTriggerRef.current && lastTriggerRef.current.focus) {
        lastTriggerRef.current.focus();
      }
    };
  }, [modalOpen]);

  // Al cerrar modal, limpiar seleccionado (opcional)
  useEffect(() => {
    if (!modalOpen) {
      // pequeño delay para evitar parpadeo si hubiera animación CSS
      const t = setTimeout(() => setSeleccionado(null), 50);
      return () => clearTimeout(t);
    }
  }, [modalOpen]);

  return (
    <section className="section anchor-offset" id="trabajos" aria-label="Galería de trabajos realizados">
      <div className="container">
        <div className="section-header">
          <div className="kicker">Trabajos</div>
          <h2 className="title">Galería de trabajos realizados</h2>
          <p className="subtitle">
            MIGRE ING SAS · Sabana de Torres — Torno, soldaduras especiales, mecánica, radiadores y repuestos.
          </p>
        </div>

        <div className="filters" role="toolbar" aria-label="Filtros de galería">
          {categorias.map((c) => (
            <button
              key={c}
              type="button"
              className="btn filter-btn"
              aria-pressed={categoria === c}
              onClick={() => setCategoria(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-3" aria-live="polite">
          {lista.map((t) => {
            const Icono = iconoPorCategoria(t.categoria);

            return (
              <article className="card" key={t.id}>
                <div className="card-inner">
                  {/* Card clickeable y accesible */}
                  <button
                    type="button"
                    className="gallery-card-btn"
                    onClick={(e) => abrirModal(t, e.currentTarget)}
                    aria-label={`Ver detalle: ${t.titulo}`}
                  >
                    {/* Imagen mini */}
                    <div className="gallery-shot" role="img" aria-label={t.alt}>
                      <img
                        src={t.imagen}
                        alt={t.alt}
                        loading="lazy"
                        decoding="async"
                        className="gallery-img"
                        onError={(e) => {
                          // Mantener fallback con clase solicitada
                          e.currentTarget.style.display = "none";
                          e.currentTarget.parentElement.classList.add("gallery-shot-fallback");
                        }}
                      />
                    </div>

                    <div style={{ marginTop: 12 }} className="pill">
                      <Icono size={18} />
                      <span>{t.categoria}</span>
                    </div>

                    <h3 style={{ fontSize: "1.05rem", marginTop: 10, marginBottom: 8 }}>{t.titulo}</h3>
                    <p className="small">{t.detalle}</p>

                    <span className="gallery-open-hint" aria-hidden="true">
                      Ver detalle
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {lista.length === 0 && (
          <p className="muted" style={{ marginTop: 12 }}>
            No hay resultados para esta categoría.
          </p>
        )}
      </div>

      {/* ===== Modal (sin librerías) ===== */}
      {modalOpen && seleccionado && (
        <div
          className="gallery-modal-overlay"
          role="presentation"
          onMouseDown={(e) => {
            // Cerrar solo si el click es en el overlay (fuera del modal)
            if (e.target === e.currentTarget) cerrarModal();
          }}
        >
          <div
            className="gallery-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            ref={modalRef}
            tabIndex={-1}
            onMouseDown={(e) => {
              // Evitar que clicks dentro del modal cierren el modal
              e.stopPropagation();
            }}
          >
            <button
              type="button"
              className="gallery-modal-close"
              onClick={cerrarModal}
              aria-label="Cerrar detalle del trabajo"
              ref={closeBtnRef}
            >
              ×
            </button>

            <div className="gallery-modal-content">
              <header className="gallery-modal-header">
                <div className="kicker">Detalle</div>
                <h3 className="gallery-modal-title" id={titleId}>
                  {seleccionado.titulo}
                </h3>

                <div className="pill" style={{ marginTop: 10 }}>
                  {React.createElement(iconoPorCategoria(seleccionado.categoria), { size: 18 })}
                  <span>{seleccionado.categoria}</span>
                </div>
              </header>

              <div className="gallery-modal-grid">
                {/* Imagen grande */}
                <div className="gallery-modal-imageWrap" role="img" aria-label={seleccionado.alt}>
                  <img
                    src={seleccionado.imagen}
                    alt={seleccionado.alt}
                    loading="lazy"
                    decoding="async"
                    className="gallery-modal-img"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.parentElement.classList.add("gallery-shot-fallback");
                    }}
                  />
                </div>

                {/* Texto */}
                <div className="gallery-modal-info">
                  <p className="small">{seleccionado.detalle}</p>

                  {Array.isArray(seleccionado.incluye) && seleccionado.incluye.length > 0 && (
                    <div style={{ marginTop: 12 }}>
                      <h4 className="gallery-modal-subtitle">Incluye</h4>
                      <ul className="list">
                        {seleccionado.incluye.map((punto, idx) => (
                          <li key={`${seleccionado.id}-p-${idx}`}>{punto}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {typeof seleccionado.nota === "string" && seleccionado.nota.trim() && (
                    <div className="gallery-modal-note" role="note" aria-label="Nota">
                      <strong>Nota:</strong> {seleccionado.nota}
                    </div>
                  )}

                  <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <button type="button" className="btn btn-primary" onClick={cerrarModal}>
                      Cerrar
                    </button>
                    <span className="hint"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
