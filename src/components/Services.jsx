import React from "react";
import { IconWrench, IconGear, IconCheck } from "./Icons.jsx";

const servicios = [
  {
    titulo: "Torno y mecanizado",
    descripcion:
      "Rectificados, ajustes, ranuras, roscas, bujes y piezas de precisión para mantenimiento e industria.",
    icono: IconGear,
  },
  {
    titulo: "Soldadura (MIG/Eléctrica)",
    descripcion:
      "Reparación y unión de estructuras y componentes. Preparación y refuerzo según necesidad del trabajo.",
    icono: IconWrench,
  },
  {
    titulo: "Fabricación de piezas a medida",
    descripcion:
      "Producción por muestra o plano. Sustitución de componentes descontinuados o con desgaste.",
    icono: IconCheck,
  },
  {
    titulo: "Mantenimiento / reparación",
    descripcion:
      "Recuperación de componentes, inspección básica, cambios de piezas y solución de fallas mecánicas comunes.",
    icono: IconWrench,
  },
  {
    titulo: "Recuperación de roscas / ejes / bujes",
    descripcion:
      "Recuperación por desgaste, ajuste de tolerancias y reparación funcional para extender vida útil.",
    icono: IconGear,
  },
];

export default function Services() {
  return (
    <section className="section anchor-offset" id="servicios" aria-label="Servicios de taller">
      <div className="container">
        <div className="section-header">
          <div className="kicker">Servicios</div>
          <h2 className="title">Servicios de taller metalmecánico</h2>
          <p className="subtitle">
            Soluciones para equipos industriales, maquinaria, mantenimiento correctivo y preventivo. Cotiza con medidas,
            muestra o descripción del requerimiento.
          </p>
        </div>

        <div className="grid grid-3">
          {servicios.map((s) => {
            const Icono = s.icono;
            return (
              <article className="card" key={s.titulo}>
                <div className="card-inner">
                  <div className="pill" style={{ marginBottom: 12 }}>
                    <Icono size={18} />
                    <span>Servicio</span>
                  </div>
                  <h3 style={{ fontSize: "1.05rem", marginBottom: 8 }}>{s.titulo}</h3>
                  <p className="small">{s.descripcion}</p>

                  <div style={{ marginTop: 12 }}>
                    <a className="btn btn-ghost" href="#contacto">
                      Cotizar este servicio
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
