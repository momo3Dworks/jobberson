// Motor de plantillas (genérico). Lo personal vive en profile/:
//   profile/profile.json  → datos de la firma y rutas de los CV
//   profile/templates.js  → textos de cada sector e idioma
// Si profile/ no existe, se usa profile.example/ para que la app arranque igual.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PROFILE_DIR = fs.existsSync(path.join(ROOT, 'profile', 'profile.json'))
  ? path.join(ROOT, 'profile')
  : path.join(ROOT, 'profile.example');
export const PROFILE_IS_EXAMPLE = path.basename(PROFILE_DIR) === 'profile.example';
export const profile = JSON.parse(fs.readFileSync(path.join(PROFILE_DIR, 'profile.json'), 'utf8'));
const T = (await import(new URL(`file:///${path.join(PROFILE_DIR, 'templates.js').replace(/\\/g, '/')}`).href)).default;

export const PERSONALIZE_MARK = '[PERSONALIZA:';
export const SECTORS = ['marketing', 'diseno', 'arquitectura', 'ingenieria', 'ventas', 'retail'];

// Ruta absoluta del CV para un idioma (las rutas del perfil son relativas a su carpeta).
export function cvPath(lang) {
  const rel = profile.cv?.[lang] || profile.cv?.es || profile.cv?.en;
  return rel ? path.resolve(PROFILE_DIR, rel) : null;
}

export function firma(lang, linkedin = profile.linkedin) {
  const optout = lang === 'es'
    ? 'Si no es la persona indicada o no le interesa, responda "no" y no volveré a escribirle.'
    : 'If you\'re not the right person or this isn\'t relevant, just reply "no" and I won\'t write again.';
  const contact = [profile.email, profile.phone, profile.city].filter(Boolean).join(' · ');
  return [
    lang === 'es' ? 'Saludos cordiales,' : 'Best regards,',
    profile.name,
    profile.title?.[lang] || profile.title?.es || null,
    contact || null,
    profile.portfolio ? `Portfolio: ${profile.portfolio}` : null,
    linkedin ? `LinkedIn: ${linkedin}` : null,
    '',
    optout,
  ].filter((l) => l !== null).join('\n');
}

function saludo(lang, contact) {
  const first = (contact.contactName || '').trim().split(/\s+/)[0];
  if (lang === 'es') return first ? `Hola ${first}:` : `Estimado equipo de ${contact.company}:`;
  return first ? `Hi ${first},` : `Hello ${contact.company} team,`;
}

export function renderEmail(contact, { linkedin } = {}) {
  const lang = contact.language === 'en' ? 'en' : 'es';
  const sector = SECTORS.includes(contact.sector) ? contact.sector : 'diseno';
  const tpl = T[lang]?.[sector] || T[lang]?.diseno || Object.values(T[lang] || T.es)[0];
  const hook = (contact.hook || '').trim();
  // Línea que hay que reescribir a mano (el envío se bloquea mientras siga el marcador).
  const personal = `${PERSONALIZE_MARK} ${lang === 'es'
    ? 'escribe 1 frase sobre algo concreto de su trabajo que te guste.'
    : 'write 1 sentence about something specific in their work you like.'}${hook ? ` Dato: ${hook}` : ''}]`;
  const vars = {
    saludo: saludo(lang, contact),
    company: contact.company || (lang === 'es' ? 'su empresa' : 'your company'),
    hook: `${personal}\n\n`,
    firma: firma(lang, linkedin || profile.linkedin),
    portfolio: profile.portfolio || '',
    nombre: profile.shortName || profile.name,
  };
  const fill = (s) => s.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? '');
  return { subject: fill(tpl.subject), body: fill(tpl.body), language: lang, sector };
}
