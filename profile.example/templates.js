// PLANTILLAS DE EJEMPLO: reemplaza cada [COMPLETA: …] con tu experiencia real.
// La app no deja aprobar ni enviar un correo mientras quede algún [COMPLETA: …].
//
// Variables disponibles:
//   {{saludo}}    "Hola Ana:" o "Estimado equipo de Acme:" (según haya nombre de contacto)
//   {{company}}   nombre de la empresa
//   {{hook}}      línea [PERSONALIZA: …] que reescribes para cada empresa
//   {{nombre}}    tu nombre corto (profile.json → shortName)
//   {{portfolio}} tu portfolio (profile.json → portfolio)
//   {{firma}}     firma completa (se arma sola desde profile.json)
//
// Hay 6 sectores × 2 idiomas. Si un sector no aplica a tu carrera, déjalo igual que otro.
// Consejo: 120–180 palabras, 2–3 logros con números, una sola pregunta al final.

const es = (asunto, servicios) => ({
  subject: asunto,
  body: `{{saludo}}

{{hook}}Soy {{nombre}}, [COMPLETA: tu cargo y años de experiencia, en una frase].

Lo que puedo aportar a {{company}}:
${servicios}

Mi portfolio: {{portfolio}}

¿Tienen 15 minutos esta semana o la próxima para conversar? Les adjunto mi CV.

{{firma}}`,
});

const en = (subject, services) => ({
  subject,
  body: `{{saludo}}

{{hook}}I'm {{nombre}}, [COMPLETA: your title and years of experience, in one sentence].

What I can bring to {{company}}:
${services}

Portfolio: {{portfolio}}

Would you have 15 minutes in the next week or two for a short call? My resume is attached.

{{firma}}`,
});

const B = (n) => `• [COMPLETA: servicio o logro ${n} relevante para este sector, idealmente con un número]`;
const E = (n) => `• [COMPLETA: service or achievement ${n} relevant to this sector, ideally with a number]`;
const tres = [1, 2, 3].map(B).join('\n');
const three = [1, 2, 3].map(E).join('\n');

export default {
  es: {
    marketing: es('[COMPLETA: asunto] para las campañas de {{company}}', tres),
    diseno: es('[COMPLETA: asunto] – colaboración con {{company}}', tres),
    arquitectura: es('[COMPLETA: asunto] para los proyectos de {{company}}', tres),
    ingenieria: es('[COMPLETA: asunto] para el equipo de {{company}}', tres),
    ventas: es('[COMPLETA: asunto] para el equipo comercial de {{company}}', tres),
    retail: es('[COMPLETA: asunto] para {{company}}', tres),
  },
  en: {
    marketing: en('[COMPLETA: subject] for {{company}} campaigns', three),
    diseno: en('[COMPLETA: subject] – working with {{company}}', three),
    arquitectura: en('[COMPLETA: subject] for {{company}} projects', three),
    ingenieria: en('[COMPLETA: subject] for the {{company}} team', three),
    ventas: en('[COMPLETA: subject] for the {{company}} sales team', three),
    retail: en('[COMPLETA: subject] for {{company}}', three),
  },
};
