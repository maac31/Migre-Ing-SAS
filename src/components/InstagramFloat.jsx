import React, { memo } from "react";
import negocio from "../data/negocio.json";

/**
 * Botón flotante de Instagram independiente.
 * - Solo ícono (SVG inline)
 * - Abre en nueva pestaña
 * - Accesible y con foco visible (vía CSS)
 * - Fallback visual "IG" si por algún motivo el SVG no se renderiza
 *
 * IMPORTANTE:
 * - Reemplaza instagramUrl en src/data/negocio.json por la URL real cuando la tengas.
 */

const InstagramFloat = memo(function InstagramFloat() {
  const instagramUrl = negocio.instagramUrl || "https://www.instagram.com/migreing";

  return (
    <a
      className="float-btn float-btn--instagram"
      href={instagramUrl}
      target="_blank"
      rel="noreferrer noopener"
      aria-label="Instagram MIGRE ING SAS"
      title="Instagram"
    >
      {/* SVG inline (sin librerías externas) */}
      <span className="float-btn__icon" aria-hidden="true">
        <svg
          className="ig-icon"
          viewBox="0 0 24 24"
          width="22"
          height="22"
          focusable="false"
          role="img"
          aria-hidden="true"
        >
          {/* Contorno tipo cámara */}
          <path
            d="M7.5 2.5h9A5 5 0 0 1 21.5 7.5v9A5 5 0 0 1 16.5 21.5h-9A5 5 0 0 1 2.5 16.5v-9A5 5 0 0 1 7.5 2.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          {/* Lente */}
          <path
            d="M12 8.3a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          {/* Flash */}
          <path
            d="M17.2 6.8h.01"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {/* Fallback si no hay SVG (o si lo ocultas por CSS): muestra IG */}
      <span className="float-btn__fallback" aria-hidden="true">
        IG
      </span>
    </a>
  );
});

export default InstagramFloat;
