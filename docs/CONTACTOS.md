# Cómo conseguir contactos y correos a medida

> 🇬🇧 English version: [CONTACTS.md](CONTACTS.md)

La app no trae contactos: cada persona arma su lista según su carrera. Hay tres formas.

## 1. A mano
En **Contactos → + Contacto**. Usa solo emails que la propia empresa publica en su web (contacto, empleo, prensa) y guarda la URL donde los viste.

## 2. Con un asistente de IA (por ejemplo, Claude Code)
Abre esta carpeta con el asistente, adjúntale tu CV y pásale el brief de abajo. Te generará `data/leads.research.json`, que importas desde **Contactos → Importar investigación**.

Después puedes pedirle: *"Redacta un correo a medida para cada empresa de data/leads.research.json, basado en mi CV y en profile/templates.js, en el formato de docs/CONTACTOS.md"*. Lo guarda en `data/custom-emails.js`, y lo cargas desde **Borradores → Cargar correos a medida**.

## 3. Importando un JSON propio
Si ya tienes una lista, como una planilla exportada, conviértela al formato de abajo.

---

## Brief de investigación (cópialo y completa lo que va entre corchetes)

> **Candidato/a:** [nombre], [ciudad, país]. Idiomas: [idiomas]. Disponible para [remoto / presencial, freelance / tiempo completo].
> **Perfil:** [cargo y años de experiencia]. Habilidades: [lista]. Logros: [2–4 logros con números]. Portfolio: [URL].
> **Sectores objetivo:** marketing, diseno, arquitectura, ingenieria, ventas, retail (usa los que apliquen).
> **Mercados:** [países o regiones e idioma].
>
> **Reglas obligatorias:**
> 1. Solo emails **publicados** en una página pública: contacto, empleo, equipo, una oferta o prensa. Guarda la URL exacta donde aparece cada uno.
> 2. Nada de adivinar emails por patrones, usar servicios de búsqueda de emails ni hacer scraping de LinkedIn o de páginas con login.
> 3. Nada de emails personales de particulares.
> 4. Si una empresa encaja pero no publica email, inclúyela con `"email": ""` y la URL de su formulario en `contactUrl`.
> 5. Verifica que la web esté activa hoy.
> 6. El `hook` debe salir de lo que leíste en su web, no de conocimiento general.
> 7. `language` es el idioma de su web o formulario (`es` o `en`), no el de su país.
> 8. Sin duplicados. Excluye las empresas que ya están en la lista.
> 9. Escribe el archivo cada ~10 contactos, para no perder progreso.

## Formato de `data/leads.research.json`
```json
[
  {
    "company": "Acme Studio",
    "website": "https://acme.com",
    "sector": "diseno",
    "country": "Argentina",
    "language": "es",
    "contactName": "",
    "contactRole": "",
    "email": "hola@acme.com",
    "emailType": "role",
    "contactUrl": "https://acme.com/contacto",
    "sourceUrl": "https://acme.com/contacto",
    "hook": "Una frase concreta sobre qué hace la empresa, en su idioma.",
    "fitReason": "Por qué encajas."
  }
]
```

## Formato de `data/custom-emails.js` (correos a medida)
Se emparejan con los contactos por el nombre exacto de la empresa (`company`). La firma se agrega sola.
```js
export default [
  {
    company: 'Acme Studio',
    subject: 'Asunto del correo',
    body: `Hola equipo de Acme:

Cuerpo del correo, sin la despedida ni la firma.`,
  },
];
```
Puedes tener varios archivos: `custom-emails.js`, `custom-emails-2.js`, etc.
