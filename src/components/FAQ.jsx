import React, { useState } from "react";

/**
 * FAQ tipo acordeón sin librerías:
 * - Controlado por estado (índice abierto).
 * - Soporta teclado: el botón es <button> (Enter/Espacio).
 *
 * Enfoque: preguntas más útiles y “reales” (decisión, proceso, materiales, tolerancias,
 * preparación del cliente, diagnóstico, calidad, logística, urgencias y post-servicio).
 */

const preguntas = [
  {
    q: "¿Qué información mínima necesito enviar para que la cotización salga bien desde el primer mensaje?",
    a: "Envía 3 cosas: 1) qué falla o qué necesitas lograr (función), 2) medidas clave (diámetros, largos, rosca, tolerancia si aplica) o una muestra, y 3) el contexto de trabajo (tipo de máquina, carga, temperatura/ambiente). Con eso te damos una opción realista y un tiempo estimado.",
  },
  {
    q: "Si no tengo plano, ¿cómo determinan medidas y tolerancias sin adivinar?",
    a: "Trabajamos por muestra y referencias del ensamble: medimos, verificamos ajustes y proponemos tolerancias acordes al uso. Si la pieza es crítica, sugerimos fabricar/recuperar con validación de montaje o pruebas básicas antes de entregar.",
  },
  {
    q: "¿Cuándo conviene recuperar una pieza y cuándo conviene fabricarla nueva?",
    a: "Depende del desgaste, el material, el costo/tiempo y el riesgo. Si la recuperación compromete resistencia o precisión, se recomienda pieza nueva. Si el cuerpo base está sano y el desgaste es localizado, recuperar suele ser más rápido y económico.",
  },
  {
    q: "¿Qué materiales trabajan y cómo eligen el más adecuado?",
    a: "Según aplicación: abrasión, temperatura, humedad, químicos y carga. Si no conoces el material original, analizamos la pieza y el uso para recomendar uno equivalente o superior (sin sobrecostos innecesarios).",
  },
  {
    q: "¿Cómo aseguran la precisión en mecanizado y ajustes (por ejemplo ejes y bujes)?",
    a: "Se controla con medición en puntos críticos, verificación de concentricidad/ajuste según el ensamble y control dimensional antes de entrega. Si el montaje requiere tolerancia específica, se define desde el inicio para evitar retrabajos.",
  },
  {
    q: "¿Qué debo revisar antes de llevar un eje, buje o carcasa para reparación?",
    a: "Ideal: limpia la pieza (si se puede), marca el lado de montaje (entrada/salida), y si hubo falla, describe ruido, vibración, calentamiento o fuga. Si hay componentes asociados (rodamiento, retén), trae la referencia o la muestra.",
  },
  {
    q: "¿Cómo manejan urgencias industriales sin sacrificar calidad?",
    a: "Priorizamos diagnóstico rápido y definimos un alcance claro. Para urgencias, proponemos la solución más segura y funcional en el menor tiempo posible; si el arreglo provisional no es recomendable, lo decimos y planteamos alternativas.",
  },
  {
    q: "Si necesito un repuesto y no tengo referencia, ¿qué datos sirven para encontrar el equivalente correcto?",
    a: "Medida interna/externa y espesor, tipo de sello (retén, o-ring, empaque), condiciones de trabajo (aceite/agua/temperatura) y dónde va montado. Con eso buscamos por medida y aplicación para evitar equivalentes incorrectos.",
  },
  {
    q: "¿Cómo evitan que un retén, sello u o-ring falle rápido después del cambio?",
    a: "Revisamos causas típicas: desgaste del eje, rayas, desalineación, exceso de temperatura o contaminación. Si el asiento está dañado, recomendamos rectificar/recuperar antes de montar el sello nuevo.",
  },
  {
    q: "¿Qué tiempos de entrega manejan y de qué depende que cambie el plazo?",
    a: "Depende de complejidad, material, disponibilidad de repuestos y carga de trabajo. Lo que más cambia tiempos es: piezas críticas con tolerancia estricta, necesidad de material especial o cuando se detectan daños adicionales durante el desmontaje.",
  },
  {
    q: "¿Pueden atender trabajos por lote o repetitivos (varias piezas iguales)?",
    a: "Sí. Para lotes, se define una pieza patrón y un control dimensional para mantener consistencia. Esto ayuda a reducir tiempos y asegurar uniformidad entre piezas.",
  },
  {
    q: "¿Qué pasa si después de entregar aparece un ajuste que requiere corrección?",
    a: "Lo ideal es que nos contactes con fotos y descripción del comportamiento. Revisamos el caso según el alcance y hacemos los ajustes necesarios cuando aplica. Nuestra meta es que el ensamble quede funcional y estable.",
  },
];

export default function FAQ() {
  const [abierto, setAbierto] = useState(0);

  function toggle(i) {
    setAbierto((prev) => (prev === i ? -1 : i));
  }

  return (
    <section className="section" aria-label="Preguntas frecuentes">
      <div className="container">
        <div className="section-header">
          <div className="kicker">FAQ</div>
          <h2 className="title">Preguntas frecuentes</h2>
          <p className="subtitle">Respuestas prácticas sobre proceso, precisión, materiales y diagnóstico.</p>
        </div>

        <div className="grid" style={{ gap: 10 }}>
          {preguntas.map((p, i) => (
            <div className="faq-item" key={p.q}>
              <button
                type="button"
                className="faq-btn"
                aria-expanded={abierto === i}
                onClick={() => toggle(i)}
              >
                <span>{p.q}</span>
                <span aria-hidden="true">{abierto === i ? "–" : "+"}</span>
              </button>

              {abierto === i && (
                <div className="faq-panel" role="region" aria-label={`Respuesta: ${p.q}`}>
                  {p.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
