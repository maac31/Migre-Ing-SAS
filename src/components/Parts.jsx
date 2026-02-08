import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import repuestosData from "../data/repuestos.json";
import marcasData from "../data/marcas.json";
import carruselData from "../data/carruselRepuestos.json";
import { IconBolt } from "./Icons.jsx";

/**
 * Componente Parts (Repuestos/Almacén):
 * - Datos en JSON (no hardcode en el componente)
 * - Marcas solo texto + buscador + ver más/menos + orden A-Z toggle
 * - Carrusel vanilla (sin librerías): flechas, puntos, swipe, autoplay opcional, teclado
 * - Performance: memo, useMemo, useCallback
 * - Accesibilidad: roles, aria-labels, control teclado, loading lazy, fallbacks
 */

const LIMITE_MARCAS_INICIAL = 16;

/* =========================
   Subcomponentes memoizados
   ========================= */

const ListaRepuestos = memo(function ListaRepuestos({ categorias }) {
  return (
    <div className="rep-cards" aria-label="Categorías de repuestos">
      {categorias.map((cat) => (
        <article className="rep-card" key={cat.id}>
          <div className="rep-card__head">
            <h3 className="rep-card__title">{cat.nombre}</h3>
            <span className="rep-tag">Almacén</span>
          </div>

          <p className="rep-card__desc">{cat.descripcion}</p>

          {Array.isArray(cat.ejemplos) && cat.ejemplos.length > 0 && (
            <ul className="rep-list">
              {cat.ejemplos.map((e, idx) => (
                <li key={`${cat.id}-e-${idx}`}>{e}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
});

const Marcas = memo(function Marcas({
  marcas,
  consulta,
  onChangeConsulta,
  verTodas,
  onToggleVerTodas,
  ordenarAZ,
  onToggleOrdenarAZ,
  totalEncontradas,
}) {
  return (
    <div className="marcas-box">
      <div className="marcas-toolbar" aria-label="Herramientas de marcas">
        <div className="marcas-search">
          <label className="marcas-label" htmlFor="marca-buscar">
            Buscar marca
          </label>
          <input
            id="marca-buscar"
            className="marcas-input"
            type="text"
            value={consulta}
            onChange={(e) => onChangeConsulta(e.target.value)}
            placeholder="Ej: BOSCH, KOYO, NTN..."
            autoComplete="off"
          />
          <span className="hint">({totalEncontradas} encontradas)</span>
        </div>

        <div className="marcas-actions">
          <button
            type="button"
            className="btn"
            onClick={onToggleOrdenarAZ}
            aria-pressed={ordenarAZ}
            aria-label="Cambiar orden alfabético"
          >
            {ordenarAZ ? "Orden: A–Z" : "Orden: Original"}
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={onToggleVerTodas}
            aria-label={verTodas ? "Ver menos marcas" : "Ver todas las marcas"}
          >
            {verTodas ? "Ver menos" : "Ver todas"}
          </button>
        </div>
      </div>

      <div className="marcas-grid" aria-label="Lista de marcas">
        {marcas.map((m) => (
          <span className="marca-chip" key={m}>
            {m}
          </span>
        ))}
      </div>

      {marcas.length === 0 && (
        <p className="small" style={{ marginTop: 10 }}>
          No se encontraron marcas con ese filtro.
        </p>
      )}
    </div>
  );
});

const Carrusel = memo(function Carrusel({ imagenes, titulo }) {
  const [indice, setIndice] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const hoverRef = useRef(false);
  const touchRef = useRef({ startX: 0, deltaX: 0, activo: false });

  const total = Array.isArray(imagenes) ? imagenes.length : 0;

  const irA = useCallback(
    (nuevo) => {
      if (total <= 0) return;
      const normalizado = (nuevo + total) % total;
      setIndice(normalizado);
    },
    [total]
  );

  const siguiente = useCallback(() => irA(indice + 1), [irA, indice]);
  const anterior = useCallback(() => irA(indice - 1), [irA, indice]);

  // Autoplay con pausa al hover/focus
  useEffect(() => {
    if (!autoplay) return;
    if (total <= 1) return;

    const id = setInterval(() => {
      if (hoverRef.current) return;
      setIndice((prev) => (prev + 1) % total);
    }, 3500);

    return () => clearInterval(id);
  }, [autoplay, total]);

  // Teclado: izquierda/derecha cuando el carrusel tiene foco
  const onKeyDown = useCallback(
    (e) => {
      if (total <= 1) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        anterior();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        siguiente();
      }
    },
    [anterior, siguiente, total]
  );

  // Swipe móvil
  const onTouchStart = useCallback((e) => {
    if (!e.touches || e.touches.length !== 1) return;
    touchRef.current.startX = e.touches[0].clientX;
    touchRef.current.deltaX = 0;
    touchRef.current.activo = true;
  }, []);

  const onTouchMove = useCallback((e) => {
    if (!touchRef.current.activo) return;
    const x = e.touches[0].clientX;
    touchRef.current.deltaX = x - touchRef.current.startX;
  }, []);

  const onTouchEnd = useCallback(() => {
    if (!touchRef.current.activo) return;
    const dx = touchRef.current.deltaX;
    touchRef.current.activo = false;

    if (Math.abs(dx) < 40) return;
    if (dx < 0) siguiente();
    else anterior();
  }, [anterior, siguiente]);

  const onErrorImg = useCallback((e) => {
    e.currentTarget.style.display = "none";
    const parent = e.currentTarget.parentElement;
    if (parent) parent.classList.add("car-img-fallback");
  }, []);

  /* =========================
     Dots limitados (sin "…")
     ========================= */
  const MAX_DOTS = 7; // ajusta a 5/7/9 si quieres
  const DOT_WINDOW = Math.floor(MAX_DOTS / 2);

  const indicesDots = useMemo(() => {
    if (total <= 0) return [];
    if (total <= MAX_DOTS) return Array.from({ length: total }, (_, i) => i);

    let start = indice - DOT_WINDOW;
    let end = indice + DOT_WINDOW;

    if (start < 0) {
      start = 0;
      end = MAX_DOTS - 1;
    }

    if (end > total - 1) {
      end = total - 1;
      start = total - MAX_DOTS;
    }

    const res = [];
    for (let i = start; i <= end; i++) res.push(i);
    return res;
  }, [indice, total]);

  if (total === 0) {
    return (
      <div className="car-box">
        <p className="small">No hay imágenes configuradas para el carrusel.</p>
      </div>
    );
  }

  const actual = imagenes[indice];

  return (
    <div className="car-box" aria-label="Carrusel de imágenes de repuestos">
      <div className="car-head">
        <div>
          <div className="kicker">Fotos</div>
          <h3 className="car-title">{titulo}</h3>
          <p className="small">Referencia de algunos productos.</p>
        </div>

        <div className="car-actions">
          <button
            type="button"
            className="btn"
            onClick={() => setAutoplay((v) => !v)}
            aria-pressed={autoplay}
            aria-label={autoplay ? "Pausar reproducción automática" : "Activar reproducción automática"}
          >
            {autoplay ? "Autoplay: ON" : "Autoplay: OFF"}
          </button>
        </div>
      </div>

      <div
        className="car"
        tabIndex={0}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Carrusel de repuestos"
        onKeyDown={onKeyDown}
        onMouseEnter={() => (hoverRef.current = true)}
        onMouseLeave={() => (hoverRef.current = false)}
        onFocus={() => (hoverRef.current = true)}
        onBlur={() => (hoverRef.current = false)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <button type="button" className="car-arrow car-arrow--left" onClick={anterior} aria-label="Imagen anterior">
          ‹
        </button>

        <div className="car-frame" aria-live="polite">
          <div className="car-imgWrap" role="img" aria-label={`Imagen ${indice + 1} de ${total}`}>
            <img
              src={actual}
              alt={`Repuesto o trabajo ${indice + 1}`}
              loading="lazy"
              decoding="async"
              className="car-img"
              onError={onErrorImg}
            />
          </div>
        </div>

        <button type="button" className="car-arrow car-arrow--right" onClick={siguiente} aria-label="Imagen siguiente">
          ›
        </button>
      </div>

      {/* Dots compactos (sin "...") */}
      <div className="car-dots" role="tablist" aria-label="Indicadores del carrusel">
        {indicesDots.map((i) => (
          <button
            key={`dot-${i}`}
            type="button"
            className={`car-dot ${i === indice ? "is-active" : ""}`}
            onClick={() => irA(i)}
            aria-label={`Ir a imagen ${i + 1} de ${total}`}
            aria-pressed={i === indice}
          />
        ))}
      </div>
    </div>
  );
});

/* =========================
   Componente principal: Parts
   ========================= */

export default function Parts() {
  const [consulta, setConsulta] = useState("");
  const [verTodas, setVerTodas] = useState(false);
  const [ordenarAZ, setOrdenarAZ] = useState(true);

  const categorias = useMemo(() => (Array.isArray(repuestosData) ? repuestosData : []), []);

  const totalEncontradas = useMemo(() => {
    const marcas = Array.isArray(marcasData) ? marcasData : [];
    const q = consulta.trim().toLowerCase();
    if (!q) return marcas.length;
    return marcas.filter((m) => m.toLowerCase().includes(q)).length;
  }, [consulta]);

  const marcasFiltradas = useMemo(() => {
    const marcas = Array.isArray(marcasData) ? marcasData : [];
    const q = consulta.trim().toLowerCase();

    let lista = marcas;
    if (q) lista = lista.filter((m) => m.toLowerCase().includes(q));

    if (ordenarAZ) lista = [...lista].sort((a, b) => a.localeCompare(b));

    if (!verTodas) lista = lista.slice(0, LIMITE_MARCAS_INICIAL);

    return lista;
  }, [consulta, ordenarAZ, verTodas]);

  const imagenesCarrusel = useMemo(() => (Array.isArray(carruselData) ? carruselData : []), []);

  const onChangeConsulta = useCallback((valor) => setConsulta(valor), []);
  const onToggleVerTodas = useCallback(() => setVerTodas((v) => !v), []);
  const onToggleOrdenarAZ = useCallback(() => setOrdenarAZ((v) => !v), []);

  return (
    <section className="section anchor-offset" id="almacen" aria-label="Repuestos y almacén">
      <div className="container">
        <div className="section-header">
          <div className="kicker">Almacén</div>
          <h2 className="title">Repuestos y Almacén</h2>
          <p className="subtitle">Stock sujeto a disponibilidad. Atención para industria, maquinaria y mantenimiento.</p>
        </div>

        {/* A) Repuestos por categorías */}
        <div className="rep-block">
          <div className="rep-note" role="note" aria-label="Nota de disponibilidad">
            <IconBolt size={18} />
            <span>
              <strong>Stock sujeto a disponibilidad.</strong> Si tienes medida o referencia, la validamos más rápido.
            </span>
          </div>

          <ListaRepuestos categorias={categorias} />
        </div>

        {/* B) Marcas (solo texto) */}
        <div className="rep-block" aria-label="Marcas que manejamos">
          <div className="section-header" style={{ marginBottom: 12 }}>
            <div className="kicker">Marcas</div>
            <h3 className="title" style={{ fontSize: "1.25rem" }}>
              Marcas que manejamos
            </h3>
            <p className="subtitle">Filtra por nombre para encontrar rápidamente.</p>
          </div>

          <Marcas
            marcas={marcasFiltradas}
            consulta={consulta}
            onChangeConsulta={onChangeConsulta}
            verTodas={verTodas}
            onToggleVerTodas={onToggleVerTodas}
            ordenarAZ={ordenarAZ}
            onToggleOrdenarAZ={onToggleOrdenarAZ}
            totalEncontradas={totalEncontradas}
          />
        </div>

        {/* C) Carrusel de fotos */}
        <div className="rep-block">
          <Carrusel imagenes={imagenesCarrusel} titulo="Repuestos" />
        </div>
      </div>
    </section>
  );
}
