import React from "react";
import { IconCheck } from "./Icons.jsx";

const testimonios = [
  {
    nombre: "Andrés G.",
    rol: "Mantenimiento industrial",
    texto:
      "Nos solucionaron una urgencia: fabricaron una pieza a medida en torno y dejaron el ajuste perfecto. Además, en el almacén conseguimos retenes y tornillería para completar el montaje.",
  },
  {
    nombre: "Diana P.",
    rol: "Supervisión de planta",
    texto:
      "Muy buena comunicación y cumplimiento. Hicieron la reparación con soldadura especializada y la entrega fue en el tiempo acordado. También nos orientaron para reducir el desgaste y mejorar la vida útil.",
  },
  {
    nombre: "Óscar R.",
    rol: "Taller de maquinaria",
    texto:
      "Atención seria y técnica. Cuando no teníamos la referencia exacta, buscaron el equivalente por medida y aplicación. Se nota experiencia en repuestos y buen criterio para recomendar opciones.",
  },
];

export default function Testimonials() {
  return (
    <section className="section" aria-label="Testimonios">
      <div className="container">
        <div className="section-header">
          <div className="kicker">Clientes</div>
          <h2 className="title">Testimonios</h2>
          <p className="subtitle">Opiniones reales (nombres genéricos) sobre servicio, calidad y tiempos.</p>
        </div>

        <div className="grid grid-3">
          {testimonios.map((t) => (
            <article className="card" key={t.nombre}>
              <div className="card-inner">
                <div className="pill" style={{ marginBottom: 12 }}>
                  <IconCheck size={18} />
                  <span>Reseña</span>
                </div>
                <p style={{ marginBottom: 12 }}>{t.texto}</p>
                <strong style={{ display: "block" }}>{t.nombre}</strong>
                <span className="hint">{t.rol}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
