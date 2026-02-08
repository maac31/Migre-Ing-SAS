import React, { useMemo, useState } from "react";
import { IconChat, IconCheck } from "./Icons.jsx";

const WHATSAPP_NUMBER = "573174005247"; 
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * Validación simple:
 * - Nombre requerido
 * - Teléfono requerido (mínimo de dígitos)
 * - Mensaje requerido
 *
 * Envío:
 * - Al enviar, se construye un texto y se abre WhatsApp con wa.me/?text=...
 * - Se muestra loader y mensaje de éxito (frontend).
 */
export default function Contact() {
  const [form, setForm] = useState({ nombre: "", telefono: "", mensaje: "" });
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState(false);

  const datos = useMemo(() => {
    return {
      direccion: "Dirección: CRA 15 #13-28 BARRIO ARGELIA ",
      horario: "Horario:  lunes a sabado: 7:00 am -12:00 / 1:30 a 6:00 pm",
      telefono: "Teléfono: 317 400 5247",
      correo: "Correo: migre.ing.sas@gmail.com ",
    };
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validar(valores) {
    const nuevos = {};

    if (!valores.nombre.trim()) nuevos.nombre = "Por favor ingresa tu nombre.";

    const telSoloDigitos = valores.telefono.replace(/\D/g, "");
    if (!valores.telefono.trim()) nuevos.telefono = "Por favor ingresa tu teléfono.";
    else if (telSoloDigitos.length < 7) nuevos.telefono = "El teléfono parece muy corto.";

    if (!valores.mensaje.trim()) nuevos.mensaje = "Por favor describe lo que necesitas (trabajo o repuesto).";

    return nuevos;
  }

  function construirTextoWhatsApp(valores) {
    // Texto realista para taller/almacén. Puedes ajustar el formato sin problema.
    const texto =
      `Hola, quisiera cotizar / consultar:\n\n` +
      `Nombre: ${valores.nombre}\n` +
      `Teléfono: ${valores.telefono}\n\n` +
      `Detalle:\n${valores.mensaje}\n\n` +
      `Gracias.`;

    return texto;
  }

  async function onSubmit(e) {
    e.preventDefault();

    setExito(false);
    const v = validar(form);
    setErrores(v);
    if (Object.keys(v).length > 0) return;

    setEnviando(true);

    // Loader breve para dar feedback (sin backend)
    await new Promise((r) => setTimeout(r, 500));

    const texto = construirTextoWhatsApp(form);
    const url = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(texto)}`;

    // Abrir WhatsApp en otra pestaña (mejor UX en desktop)
    window.open(url, "_blank", "noopener,noreferrer");

    setEnviando(false);
    setExito(true);

    // Limpieza del formulario (opcional)
    setForm({ nombre: "", telefono: "", mensaje: "" });
  }

  return (
    <section className="section anchor-offset" id="contacto" aria-label="Contacto">
      <div className="container">
        <div className="section-header">
          <div className="kicker">Contacto</div>
          <h2 className="title">Cotiza o consulta disponibilidad</h2>
          <p className="subtitle">
            Completa el formulario y se enviará automáticamente el mensaje por WhatsApp con tus datos.
          </p>
        </div>

        <div className="grid grid-2">
          <div className="card">
            <div className="card-inner">
              <h3 style={{ fontSize: "1.05rem", marginBottom: 10 }}>Formulario</h3>

              {exito && (
                <div className="success" role="status" aria-live="polite">
                  <IconCheck size={16} /> Listo: se abrió WhatsApp con el mensaje prellenado.
                </div>
              )}

              <form className="form" onSubmit={onSubmit} noValidate>
                <div className="field">
                  <label className="label" htmlFor="nombre">Nombre</label>
                  <input
                    className="input"
                    id="nombre"
                    name="nombre"
                    type="text"
                    value={form.nombre}
                    onChange={onChange}
                    autoComplete="name"
                    aria-invalid={Boolean(errores.nombre)}
                    aria-describedby={errores.nombre ? "err-nombre" : undefined}
                  />
                  {errores.nombre && <div className="error" id="err-nombre">{errores.nombre}</div>}
                </div>

                <div className="field">
                  <label className="label" htmlFor="telefono">Teléfono</label>
                  <input
                    className="input"
                    id="telefono"
                    name="telefono"
                    type="tel"
                    value={form.telefono}
                    onChange={onChange}
                    autoComplete="tel"
                    placeholder="Ej: 3001234567"
                    aria-invalid={Boolean(errores.telefono)}
                    aria-describedby={errores.telefono ? "err-telefono" : undefined}
                  />
                  {errores.telefono && <div className="error" id="err-telefono">{errores.telefono}</div>}
                  <div className="hint">Tip: agrega medida/referencia si es repuesto, o material/uso si es trabajo.</div>
                </div>

                <div className="field">
                  <label className="label" htmlFor="mensaje">Mensaje</label>
                  <textarea
                    className="textarea"
                    id="mensaje"
                    name="mensaje"
                    value={form.mensaje}
                    onChange={onChange}
                    placeholder="Ej: Necesito fabricar un buje (diámetro X, largo Y) / Busco rodamiento por medida..."
                    aria-invalid={Boolean(errores.mensaje)}
                    aria-describedby={errores.mensaje ? "err-mensaje" : undefined}
                  />
                  {errores.mensaje && <div className="error" id="err-mensaje">{errores.mensaje}</div>}
                </div>

                <div className="inline">
                  <button className="btn btn-primary" type="submit" disabled={enviando}>
                    {enviando ? "Abriendo WhatsApp..." : "Enviar por WhatsApp"}
                  </button>

                  <a
                    className="btn"
                    href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Hola, quiero cotizar un trabajo o consultar repuestos.")}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Abrir WhatsApp sin formulario"
                  >
                    <IconChat size={18} /> WhatsApp directo
                  </a>
                </div>
              </form>
            </div>
          </div>

          <aside className="card" aria-label="Datos de contacto">
            <div className="card-inner">
              <h3 style={{ fontSize: "1.05rem", marginBottom: 10 }}>Datos</h3>

              <div className="grid" style={{ gap: 10 }}>
                <div className="pill">{datos.direccion}</div>
                <div className="pill">{datos.horario}</div>
                <div className="pill">{datos.telefono}</div>
                <div className="pill">{datos.correo}</div>
              </div>

              <div style={{ marginTop: 14 }}>
                <p className="small">
                  Para repuestos: incluye <strong>medida</strong>, <strong>referencia</strong> o una <strong>muestra</strong>.
                  Para taller: describe <strong>uso</strong>, <strong>material</strong> y <strong>urgencia</strong>.
                </p>
              </div>

              <div style={{ marginTop: 14 }}>
                <a className="btn btn-primary" href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Hola, quiero cotizar / consultar disponibilidad. ¿Me puedes ayudar?")}`} target="_blank" rel="noreferrer">
                  <IconChat size={18} /> Abrir WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
