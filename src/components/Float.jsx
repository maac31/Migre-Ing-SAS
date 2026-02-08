import React from "react";
import InstagramFloat from "./InstagramFloat.jsx";

/**
 * Wrapper para acciones flotantes.
 * Mantiene WhatsAppFloat intacto y agrega Instagram arriba.
 */
export default function Floats() {
  return (
    <div className="float-stack" aria-label="Acciones flotantes">
      <InstagramFloat />
    </div>
  );
}
