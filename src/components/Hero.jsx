import React from "react";
import { IconCheck, IconWrench, IconBolt } from "./Icons.jsx";
import negocio from "../data/negocio.json";

const WHATSAPP_URL =
  "https://wa.me/573174005247?text=Hola%20quiero%20cotizar%20un%20trabajo%20o%20consultar%20repuestos.";

export default function Hero() {
  return (
    <section className="section hero" aria-label="Sección principal">
      <div className="container hero-grid">
        <div className="hero-card">
          <div className="kicker">Soluciones metalmecánicas + repuestos</div>

          <h1>Fabricación y reparación de piezas + repuestos industriales en un solo lugar</h1>

          {/* NUEVO: Propietario (desde JSON, discreto y profesional) */}
          <p className="hero-owner">
            Propietario: <strong>{negocio.propietario}</strong>
          </p>

          <p className="hero-lead">
            Atención para mantenimiento, industria, maquinaria y equipos. Combinamos taller (torno, soldadura, mecanizado)
            con almacén de repuestos para que tu operación no se detenga.
          </p>

          <div className="hero-ctas">
            <a className="btn btn-primary" href="#contacto">
              Solicitar cotización
            </a>
            <a className="btn" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              Consultar por WhatsApp
            </a>
            <a className="btn btn-ghost" href="#almacen">
              Ver repuestos
            </a>
          </div>

          <div className="hero-bullets" aria-label="Beneficios principales">
            <span className="pill">
              <IconCheck size={18} /> Tiempos de respuesta orientados a urgencias
            </span>
            <span className="pill">
              <IconCheck size={18} /> Precisión en medidas y acabados
            </span>
            <span className="pill">
              <IconCheck size={18} /> Garantía y soporte post-servicio
            </span>
          </div>
        </div>

        <aside className="card hero-side" aria-label="Panel informativo">
          <div className="card-inner">
            <div className="section-header" style={{ marginBottom: 14 }}>
              <div className="kicker">Enfoque operativo</div>
              <h2 className="title">Taller listo para producción y mantenimiento</h2>
              <p className="subtitle">
                Ideal para clientes que necesitan reparar o fabricar, y al mismo tiempo conseguir consumibles y repuestos.
              </p>
            </div>

            <div className="stats">
              <div className="stat">
                <span aria-hidden="true">
                  <IconWrench size={20} />
                </span>
                <div>
                  <strong>Trabajo a medida</strong>
                  <span>Planos, muestras o medidas en sitio (según caso).</span>
                </div>
              </div>

              <div className="stat">
                <span aria-hidden="true">
                  <IconBolt size={20} />
                </span>
                <div>
                  <strong>Continuidad de operación</strong>
                  <span>Soluciones rápidas para evitar paradas prolongadas.</span>
                </div>
              </div>

              <div className="stat">
                <span aria-hidden="true">
                  <IconCheck size={20} />
                </span>
                <div>
                  <strong>Calidad verificable</strong>
                  <span>Revisión dimensional básica y recomendaciones técnicas.</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
