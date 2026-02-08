import React from "react";
import { IconBolt } from "./Icons.jsx";

/**
 * Cinta / badge opcional:
 * - Útil para reforzar “Atención rápida / urgencias industriales”.
 * - Se deja simple para no cargar la UI.
 */
export default function EmergencyBadge() {
  return (
    <div className="badge-emergency" role="note" aria-label="Aviso de atención rápida">
      <div className="container badge-inner">
        <IconBolt size={18} aria-hidden="true" />
        <strong>Atención rápida</strong>
        <span className="muted">/ Urgencias industriales (según disponibilidad)</span>
      </div>
    </div>
  );
}
