import React, { memo, useMemo } from "react";
import negocio from "../data/negocioInfo.json";

/**
 * Ubicaciones:
 * - Lee ubicaciones desde src/data/negocio.json
 * - Botón: si existe googleMapsUrl (link directo), se usa; si no, se genera por query
 * - Iframe embed: se genera por query para mantener estabilidad y rendimiento
 * - Accesible: titles únicos, aria-labels, loading lazy
 */

function codificarQueryGoogleMaps(texto) {
  return encodeURIComponent(texto || "");
}

const UbicacionCard = memo(function UbicacionCard({ ubicacion }) {
  const encoded = useMemo(() => codificarQueryGoogleMaps(ubicacion.googleMapsQuery), [ubicacion.googleMapsQuery]);

  // URL por query (fallback)
  const urlMapsPorQuery = useMemo(() => `https://www.google.com/maps?q=${encoded}`, [encoded]);

  // Si viene una URL directa (como el Taller), la usamos
  const urlMapsFinal = useMemo(() => {
    if (typeof ubicacion.googleMapsUrl === "string" && ubicacion.googleMapsUrl.trim()) {
      return ubicacion.googleMapsUrl.trim();
    }
    return urlMapsPorQuery;
  }, [ubicacion.googleMapsUrl, urlMapsPorQuery]);

  // Embed por query (recomendado por simplicidad y consistencia)
  const urlEmbed = useMemo(() => `https://www.google.com/maps?q=${encoded}&output=embed`, [encoded]);

  const tituloIframe = useMemo(() => {
    if (ubicacion.id === "almacen") return "Mapa Almacén MIGRE ING SAS";
    if (ubicacion.id === "taller") return "Mapa Taller MIGRE ING SAS";
    return `Mapa ${ubicacion.nombre} MIGRE ING SAS`;
  }, [ubicacion.id, ubicacion.nombre]);

  const ariaAbrir = useMemo(() => {
    if (ubicacion.id === "almacen") return "Abrir ubicación del Almacén en Google Maps";
    if (ubicacion.id === "taller") return "Abrir ubicación del Taller en Google Maps";
    return `Abrir ubicación del ${ubicacion.nombre} en Google Maps`;
  }, [ubicacion.id, ubicacion.nombre]);

  return (
    <article className="ubicacion-card" aria-label={`Ubicación: ${ubicacion.nombre}`}>
      <div className="ubicacion-card__head">
        <h3 className="ubicacion-card__title">{ubicacion.nombre}</h3>
        <span className="ubicacion-card__badge">Sabana de Torres</span>
      </div>

      <p className="ubicacion-card__address">{ubicacion.direccion}</p>

      <div className="ubicacion-card__actions">
        <a
          className="btn btn-primary"
          href={urlMapsFinal}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={ariaAbrir}
        >
          Abrir en Google Maps
        </a>

      </div>

      <div className="map-embed" aria-label={`Mapa embebido: ${ubicacion.nombre}`}>
        <iframe
          title={tituloIframe}
          src={urlEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </article>
  );
});

export default function Ubicaciones() {
  const ubicaciones = useMemo(() => {
    const lista = negocio && Array.isArray(negocio.ubicaciones) ? negocio.ubicaciones : [];
    const orden = { almacen: 1, taller: 2 };
    return [...lista].sort((a, b) => (orden[a.id] || 99) - (orden[b.id] || 99));
  }, []);

  if (ubicaciones.length === 0) return null;

  return (
    <section className="section anchor-offset" id="ubicaciones" aria-label="Ubicaciones en Google Maps">
      <div className="container">
        <div className="section-header">
          <div className="kicker">Ubicación</div>
          <h2 className="title">Cómo llegar</h2>
          <p className="subtitle">Encuéntranos en Sabana de Torres. Almacén y Taller en ubicaciones separadas.</p>
        </div>

        <div className="ubicaciones-grid" role="list" aria-label="Lista de ubicaciones">
          {ubicaciones.map((u) => (
            <div role="listitem" key={u.id}>
              <UbicacionCard ubicacion={u} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
