import React from "react";
import { IconCheck, IconGear, IconWrench } from "./Icons.jsx";

const razones = [
  {
    titulo: "Experiencia en mantenimiento",
    texto: "Enfoque práctico para resolver fallas repetitivas y reducir tiempos fuera de servicio.",
    icono: IconWrench,
  },
  {
    titulo: "Precisión en mecanizado",
    texto: "Ajustes, tolerancias y acabados acordes al uso real de la pieza y su entorno.",
    icono: IconGear,
  },
  {
    titulo: "Materiales y asesoría",
    texto: "Recomendaciones por desgaste, temperatura, fricción y condiciones de operación.",
    icono: IconCheck,
  },
  {
    titulo: "Entrega y comunicación",
    texto: "Estado del trabajo, tiempos estimados y opciones de solución según urgencia.",
    icono: IconCheck,
  },
  {
    titulo: "Facturación / garantía",
    texto: "Soporte post-servicio y respaldo en trabajos según alcance acordado.",
    icono: IconCheck,
  },
];

export default function WhyUs() {
  return (
    <section className="section anchor-offset" id="nosotros" aria-label="Por qué elegirnos">
      <div className="container">
        <div className="section-header">
          <div className="kicker">Confianza</div>
          <h2 className="title">Por qué elegirnos</h2>
          <p className="subtitle">
            Un taller y almacén pensado para la operación diaria: piezas, reparación y repuestos para mantener tu equipo
            trabajando.
          </p>
        </div>

        <div className="grid grid-3">
          {razones.map((r) => {
            const Icono = r.icono;
            return (
              <article className="card" key={r.titulo}>
                <div className="card-inner">
                  <div className="pill" style={{ marginBottom: 12 }}>
                    <Icono size={18} />
                    <span>Razón</span>
                  </div>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: 8 }}>{r.titulo}</h3>
                  <p className="small">{r.texto}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
