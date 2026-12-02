// Idiomas de la interfaz. Detecta el idioma del sistema (navigator.languages) y recuerda la elección manual.
import { createContext, useContext } from 'react';

const KEY = 'jobberson.lang';

export function detectLang() {
  const saved = localStorage.getItem(KEY);
  if (saved === 'es' || saved === 'en') return saved;
  const sys = (navigator.languages?.[0] || navigator.language || 'en').toLowerCase();
  return sys.startsWith('es') ? 'es' : 'en';
}
export const saveLang = (l) => localStorage.setItem(KEY, l);

const es = {
  brandSub: 'Búsqueda de proyectos',
  connecting: 'Conectando con el servidor…',
  connectingHint: '¿Está corriendo INICIAR.bat o npm run dev?',
  gmail: 'Gmail', today: 'hoy', gmailOff: 'Gmail sin configurar', gmailOffSub: 'completa .env',
  setupExample: 'Estás usando el perfil de ejemplo. Copia profile.example como profile y completa tus datos y plantillas.',
  setupCv: 'No encuentro tu CV en {langs}. Revisa las rutas "cv" de profile/profile.json.',
  langEs: 'español', langEn: 'inglés', nor: ' ni en ',
  openTutorial: 'Ver tutorial',

  tabs: { resumen: 'Resumen', contactos: 'Contactos', borradores: 'Borradores', enviados: 'Enviados', respuestas: 'Respuestas', auditoria: 'Auditoría' },
  sectors: { marketing: 'Marketing', diseno: 'Diseño', arquitectura: 'Arquitectura', ingenieria: 'Ingeniería', ventas: 'Ventas', retail: 'Retail' },
  cstatus: { new: 'Nuevo', drafted: 'Borrador', sent: 'Enviado', replied: 'Respondió', do_not_contact: 'No contactar' },
  estatus: { draft: 'Borrador', approved: 'Aprobado', queued: 'En cola', sent: 'Enviado', failed: 'Error' },

  kpi: { contacts: 'Contactos', withEmail: 'Con email', drafts: 'Borradores', sent: 'Enviados', replies: 'Respuestas', rate: 'Tasa de respuesta' },
  funnel: 'Embudo por sector',
  fn: { contacts: 'Contactos', sent: 'Enviados', replied: 'Respondieron', sentOnly: 'Enviados sin respuesta', unsent: 'Sin enviar', ofContactsT: 'de los contactos', ofSentT: 'de los enviados', rateShort: 'Tasa', chart: 'Gráfico', table: 'Tabla', view: 'Vista', legend: 'Leyenda', best: 'Mejor tasa', rate: 'Tasa de respuesta', axis: 'contactos por sector', empty: 'Aún no hay contactos. Agrega o importa algunos para ver el embudo.' }, sector: 'Sector', contacts: 'Contactos', sentCol: 'Enviados', repliedCol: 'Respondieron',
  workflow: 'Flujo de trabajo',
  steps: [
    ['Contactos:', 'importa la investigación o agrega contactos a mano (solo emails publicados, con su fuente).'],
    ['Genera borradores:', 'selecciona contactos y crea correos con la plantilla de su sector e idioma.'],
    ['Revisa y aprueba', 'cada borrador: personaliza la primera línea y verifica el destinatario.'],
    ['Envía', 'uno a uno o pon en cola los aprobados (respeta el límite diario).'],
    ['Sincroniza respuestas', 'desde Gmail y haz seguimiento a los 5–7 días si no hubo respuesta.'],
  ],

  search: 'Buscar…', allSectors: 'Todos los sectores', allStatus: 'Todos los estados',
  importResearch: 'Importar investigación', addContact: '+ Contacto', generate: 'Generar borradores',
  imported: 'Importados {added} nuevos (de {total})', draftsCreated: '{n} borradores creados',
  newContact: 'Nuevo contacto', cancel: 'Cancelar', save: 'Guardar', saved: 'Guardado', contactAdded: 'Contacto agregado',
  company: 'Empresa', language: 'Idioma', contact: 'Contacto', email: 'Email', status: 'Estado',
  edit: 'Editar', form: 'formulario', source: 'fuente', notes: 'Notas', whyFit: 'Por qué encaja',
  del: 'Eliminar', deleted: 'Eliminado', confirmDelete: '¿Eliminar {name}?', dnc: 'No contactar', dncDone: 'Marcado: no contactar',
  noContacts: 'Sin contactos. Importa la investigación o agrega uno.',
  f: { company: 'Empresa *', website: 'Web', contactName: 'Nombre contacto', contactRole: 'Cargo', email: 'Email (publicado)', sourceUrl: 'URL donde se publicó', country: 'País', hook: 'Gancho personal (1 frase sobre la empresa)' },
  spanish: 'Español', english: 'English',

  draftsHelp: 'Revisa cada correo, apruébalo y luego envíalo. La cola envía uno cada {s}s respetando el límite diario.',
  loadCustom: 'Cargar correos a medida', customLoaded: 'Correos a medida: {created} nuevos, {replaced} reemplazados, {skipped} omitidos',
  sendApproved: 'Enviar aprobados', confirmQueue: '¿Poner en cola {n} correos aprobados para envío?', queued: '{n} en cola',
  noEmailForm: 'sin email: postular por formulario',
  withEmailTab: 'Con email', viaFormTab: 'Por formulario', noDraftsHere: 'No hay borradores en este grupo.',
  viaFormHelp: 'Estas empresas no publican email: abre cada borrador, usa "Abrir formulario" y "Copiar texto" para postular en su web.', custom: 'A medida',
  to: 'Para', subject: 'Asunto', message: 'Mensaje', attachCv: 'Adjuntar CV ({doc} PDF)', cvEs: 'Currículum', cvEn: 'Resume',
  formHelp: 'Esta empresa no publica email. Copia el texto y pégalo en su formulario:', openForm: 'Abrir formulario ↗',
  copyText: 'Copiar texto', copied: 'Texto copiado', draftDeleted: 'Borrador eliminado', approve: 'Aprobar', approved: 'Aprobado',
  sendNow: 'Enviar ahora', askSendTitle: 'Enviar este correo', sentOkTitle: 'Enviado', sentTo: 'Tu correo salió hacia {to}.', sending: 'Enviando…', sendFailed: 'No se pudo enviar', askQueueTitle: 'Enviar aprobados', askDeleteTitle: 'Eliminar contacto', confirmSend: '¿Enviar ahora a {to}?', sentOk: 'Enviado ✔',
  noDrafts: 'No hay borradores. Ve a Contactos, selecciona y pulsa "Generar borradores".',

  date: 'Fecha', replied: 'Respondió', followUp: 'Seguimiento ({d}d)', waiting: 'Esperando · {d}d', noSent: 'Aún no hay correos enviados.',

  repliesHelp: 'Busca en Gmail las respuestas de los contactos a los que escribiste, incluidas las de otras personas de la misma empresa.',
  sync: 'Sincronizar Gmail', newReplies: '{n} respuestas nuevas', manual: 'a mano', auto: 'automática',
  openGmail: 'Abrir en Gmail ↗', markUnread: 'Marcar no leído', markRead: 'Marcar leído', noReplies: 'Sin respuestas todavía.',

  manualTitle: 'Registrar respuesta desde otro correo',
  manualHelp: 'Úsalo cuando responde otra persona o desde otra dirección (por ejemplo, escribiste a hello@ y contestó una persona). "Sincronizar Gmail" ya detecta solo las respuestas del mismo dominio de empresa; esto cubre el resto y guarda ese correo en el contacto para futuras sincronizaciones.',
  sentEmail: 'Correo enviado *', pickCompany: 'Elige empresa…', repliedFrom: 'Respondió desde *', replySummary: 'Resumen de la respuesta',
  registerReply: 'Registrar respuesta', replyRegistered: 'Respuesta registrada', activity: 'Registro de actividad', action: 'Acción', detail: 'Detalle',

  // Móvil
  mobileTitle: 'Usar en el móvil',
  mobileIntro: 'Conecta tu teléfono a la misma red Wi-Fi que esta computadora y escanea el código. El acceso está protegido con un PIN y solo funciona dentro de tu red local.',
  mobilePin: 'PIN de acceso', mobileUrl: 'O abre esta dirección',
  mobileNoLan: 'No encontré una red local activa. Conecta esta computadora a una red Wi-Fi o por cable.',
  mobileRemote: 'Ya estás en un dispositivo remoto. El código QR solo se muestra en la computadora donde corre Jobberson.',
  mobileTip: 'Consejo: en el teléfono, usa "Agregar a pantalla de inicio" para abrir Jobberson como una app.',
  mobileFirewall: 'Si no carga, permite Node.js en el firewall de Windows (redes privadas). Jobberson tiene que estar abierto en esta computadora.',

  // Pie
  footerTag: 'Búsqueda de proyectos con correos personalizados.',
  footerPrivacy: 'Tus datos se quedan en tu equipo: nada se sube a la nube.',
  footerMade: 'Hecho para personas que buscan su próximo proyecto.',
  createdBy: 'Creado por', portfolio3d: 'Portfolio Three.js',
  tutorial: 'Tutorial', mobile: 'Usar en el móvil', docs: 'Guía de contactos',

  // Tutorial
  tut: {
    label: 'Tutorial de uso', step: 'Paso {n} de {total}', prev: 'Anterior', next: 'Siguiente', finish: 'Empezar', close: 'Cerrar',
    ok: 'Listo', pending: 'Pendiente', goTo: 'Ir a {tab}',
    steps: [
      { icon: 'spark', title: 'Bienvenido a Jobberson',
        body: ['Jobberson te ayuda a encontrar proyectos y empleo con correos personalizados, enviados desde tu propio Gmail.',
          'Todo corre en tu computadora: tus contactos, correos y respuestas nunca salen de tu equipo.',
          'En unos pasos configuras tu cuenta según tu perfil. Abajo ves qué tienes listo y qué falta.'] },
      { icon: 'mail', title: 'Conecta tu Gmail', check: 'gmail',
        body: ['Jobberson usa una contraseña de aplicación de Google, no tu contraseña normal.',
          '1. Activa la verificación en 2 pasos en tu cuenta de Google.',
          '2. Crea una contraseña de aplicación llamada "Jobberson" y copia el código de 16 letras.',
          '3. Pega tu Gmail y ese código en el archivo .env (GMAIL_USER y GMAIL_APP_PASSWORD).',
          'No compartas ese código con nadie.'],
        links: [['Verificación en 2 pasos', 'https://myaccount.google.com/signinoptions/twosv'], ['Contraseñas de aplicación', 'https://myaccount.google.com/apppasswords']] },
      { icon: 'user', title: 'Tu perfil y tus CV', check: 'profile',
        body: ['En profile/profile.json completa tu nombre, tu cargo (en español e inglés), tu teléfono, tu ciudad, tu portfolio y tu LinkedIn. Con eso se arma sola la firma de todos los correos.',
          'Copia tus CV en PDF dentro de la carpeta profile y pon sus nombres en "cv.es" y "cv.en". Se adjuntan según el idioma de cada empresa.'] },
      { icon: 'doc', title: 'Tus plantillas por sector',
        body: ['En profile/templates.js hay 12 plantillas: 6 sectores (marketing, diseño, arquitectura, ingeniería, ventas y retail) en español y en inglés.',
          'Reemplaza cada [COMPLETA: …] con tu experiencia real: 2 o 3 logros con números que le importen a ese sector.',
          'La app no deja aprobar ni enviar mientras quede algún [COMPLETA: …].'] },
      { icon: 'users', title: 'Arma tu lista de contactos', check: 'contacts', tab: 'contactos',
        body: ['Agrega empresas a mano o importa una lista (data/leads.research.json). En docs/CONTACTOS.md hay un brief para crearla con un asistente de IA.',
          'Usa solo emails que la propia empresa publica en su web, y guarda la URL de la fuente. Nada de adivinar emails ni de usar LinkedIn.'] },
      { icon: 'edit', title: 'Borradores personalizados', tab: 'borradores',
        body: ['Selecciona contactos y pulsa "Generar borradores", o carga correos a medida (data/custom-emails.js).',
          'Reescribe la línea [PERSONALIZA: …] con algo concreto de cada empresa: es lo que más respuestas consigue.',
          'Si una empresa no publica email, usa "Abrir formulario" y "Copiar texto".'] },
      { icon: 'send', title: 'Aprueba y envía', check: 'sent',
        body: ['Nada se envía sin tu clic. "Enviar aprobados" los pone en una cola que respeta un límite diario y una espera entre envíos.',
          'Empieza con 20–25 correos por día: Gmail penaliza los envíos masivos en frío.',
          'Escribe de martes a jueves por la mañana, y haz un solo seguimiento a los 5–7 días.'] },
      { icon: 'inbox', title: 'Respuestas y auditoría', tab: 'respuestas',
        body: ['"Sincronizar Gmail" trae las respuestas, incluidas las de otras personas de la misma empresa. Las respuestas automáticas se marcan aparte y no cuentan en tu tasa.',
          'Si alguien responde desde otro correo, regístralo en Auditoría. Quien responde "no" pasa a No contactar.'] },
      { icon: 'phone', title: 'Llévalo en el bolsillo',
        body: ['Puedes usar Jobberson desde tu teléfono en la misma red Wi-Fi: abre "Usar en el móvil" en el pie de página y escanea el código QR.',
          'Puedes volver a ver este tutorial cuando quieras con el botón "?" de la esquina.'] },
    ],
    checks: { gmail: 'Gmail conectado', profile: 'Perfil propio', cvEs: 'CV en español', cvEn: 'CV en inglés', contacts: '{n} contactos', sent: '{n} enviados hoy de {max}' },
  },

  // Acciones de auditoría guardadas en español → se muestran tal cual
  auditActions: {},
};

const en = {
  brandSub: 'Project hunting',
  connecting: 'Connecting to the server…',
  connectingHint: 'Is INICIAR.bat or npm run dev running?',
  gmail: 'Gmail', today: 'today', gmailOff: 'Gmail not set up', gmailOffSub: 'fill in .env',
  setupExample: 'You are using the example profile. Copy profile.example to profile and fill in your details and templates.',
  setupCv: 'I can\'t find your {langs} resume. Check the "cv" paths in profile/profile.json.',
  langEs: 'Spanish', langEn: 'English', nor: ' or ',
  openTutorial: 'Open tutorial',

  tabs: { resumen: 'Overview', contactos: 'Contacts', borradores: 'Drafts', enviados: 'Sent', respuestas: 'Replies', auditoria: 'Audit' },
  sectors: { marketing: 'Marketing', diseno: 'Design', arquitectura: 'Architecture', ingenieria: 'Engineering', ventas: 'Sales', retail: 'Retail' },
  cstatus: { new: 'New', drafted: 'Draft', sent: 'Sent', replied: 'Replied', do_not_contact: 'Do not contact' },
  estatus: { draft: 'Draft', approved: 'Approved', queued: 'Queued', sent: 'Sent', failed: 'Error' },

  kpi: { contacts: 'Contacts', withEmail: 'With email', drafts: 'Drafts', sent: 'Sent', replies: 'Replies', rate: 'Reply rate' },
  funnel: 'Funnel by sector',
  fn: { contacts: 'Contacts', sent: 'Sent', replied: 'Replied', sentOnly: 'Sent, no reply yet', unsent: 'Not sent', ofContactsT: 'of contacts', ofSentT: 'of sent', rateShort: 'Rate', chart: 'Chart', table: 'Table', view: 'View', legend: 'Legend', best: 'Best rate', rate: 'Reply rate', axis: 'contacts per sector', empty: 'No contacts yet. Add or import some to see the funnel.' }, sector: 'Sector', contacts: 'Contacts', sentCol: 'Sent', repliedCol: 'Replied',
  workflow: 'Workflow',
  steps: [
    ['Contacts:', 'import your research or add contacts by hand (published emails only, with their source).'],
    ['Generate drafts:', 'select contacts and create emails from their sector and language template.'],
    ['Review and approve', 'each draft: personalize the first line and check the recipient.'],
    ['Send', 'one by one, or queue the approved ones (the daily limit is respected).'],
    ['Sync replies', 'from Gmail and follow up after 5–7 days if there was no answer.'],
  ],

  search: 'Search…', allSectors: 'All sectors', allStatus: 'All statuses',
  importResearch: 'Import research', addContact: '+ Contact', generate: 'Generate drafts',
  imported: 'Imported {added} new (of {total})', draftsCreated: '{n} drafts created',
  newContact: 'New contact', cancel: 'Cancel', save: 'Save', saved: 'Saved', contactAdded: 'Contact added',
  company: 'Company', language: 'Language', contact: 'Contact', email: 'Email', status: 'Status',
  edit: 'Edit', form: 'form', source: 'source', notes: 'Notes', whyFit: 'Why it fits',
  del: 'Delete', deleted: 'Deleted', confirmDelete: 'Delete {name}?', dnc: 'Do not contact', dncDone: 'Marked: do not contact',
  noContacts: 'No contacts yet. Import your research or add one.',
  f: { company: 'Company *', website: 'Website', contactName: 'Contact name', contactRole: 'Role', email: 'Email (published)', sourceUrl: 'URL where it was published', country: 'Country', hook: 'Personal hook (1 sentence about the company)' },
  spanish: 'Español', english: 'English',

  draftsHelp: 'Review each email, approve it, then send it. The queue sends one every {s}s and respects the daily limit.',
  loadCustom: 'Load tailored emails', customLoaded: 'Tailored emails: {created} new, {replaced} replaced, {skipped} skipped',
  sendApproved: 'Send approved', confirmQueue: 'Queue {n} approved emails for sending?', queued: '{n} queued',
  noEmailForm: 'no email: apply via form',
  withEmailTab: 'With email', viaFormTab: 'Via form', noDraftsHere: 'No drafts in this group.',
  viaFormHelp: 'These companies do not publish an email: open each draft and use "Open form" and "Copy text" to apply on their website.', custom: 'Tailored',
  to: 'To', subject: 'Subject', message: 'Message', attachCv: 'Attach resume ({doc} PDF)', cvEs: 'Spanish', cvEn: 'English',
  formHelp: 'This company doesn\'t publish an email. Copy the text and paste it into their form:', openForm: 'Open form ↗',
  copyText: 'Copy text', copied: 'Text copied', draftDeleted: 'Draft deleted', approve: 'Approve', approved: 'Approved',
  sendNow: 'Send now', askSendTitle: 'Send this email', sentOkTitle: 'Sent', sentTo: 'Your email is on its way to {to}.', sending: 'Sending…', sendFailed: 'Could not send', askQueueTitle: 'Send approved emails', askDeleteTitle: 'Delete contact', confirmSend: 'Send now to {to}?', sentOk: 'Sent ✔',
  noDrafts: 'No drafts yet. Go to Contacts, select some and press "Generate drafts".',

  date: 'Date', replied: 'Replied', followUp: 'Follow up ({d}d)', waiting: 'Waiting · {d}d', noSent: 'No emails sent yet.',

  repliesHelp: 'Searches Gmail for replies from the contacts you wrote to, including other people at the same company.',
  sync: 'Sync Gmail', newReplies: '{n} new replies', manual: 'manual', auto: 'auto-reply',
  openGmail: 'Open in Gmail ↗', markUnread: 'Mark unread', markRead: 'Mark read', noReplies: 'No replies yet.',

  manualTitle: 'Log a reply from another address',
  manualHelp: 'Use this when someone else replies, or from another address (e.g. you wrote to hello@ and a person answered). "Sync Gmail" already detects replies from the same company domain; this covers the rest and saves that address on the contact for future syncs.',
  sentEmail: 'Sent email *', pickCompany: 'Pick a company…', repliedFrom: 'Replied from *', replySummary: 'Reply summary',
  registerReply: 'Log reply', replyRegistered: 'Reply logged', activity: 'Activity log', action: 'Action', detail: 'Detail',

  mobileTitle: 'Use on your phone',
  mobileIntro: 'Connect your phone to the same Wi-Fi as this computer and scan the code. Access is PIN-protected and only works inside your local network.',
  mobilePin: 'Access PIN', mobileUrl: 'Or open this address',
  mobileNoLan: 'No active local network found. Connect this computer to Wi-Fi or Ethernet.',
  mobileRemote: 'You\'re already on a remote device. The QR code is only shown on the computer running Jobberson.',
  mobileTip: 'Tip: on your phone, use "Add to Home Screen" to open Jobberson like an app.',
  mobileFirewall: 'If it doesn\'t load, allow Node.js in the Windows firewall (private networks). Jobberson must stay open on this computer.',

  footerTag: 'Project hunting with personalized emails.',
  footerPrivacy: 'Your data stays on your device: nothing is uploaded to the cloud.',
  footerMade: 'Made for people looking for their next project.',
  createdBy: 'Created by', portfolio3d: 'Three.js portfolio',
  tutorial: 'Tutorial', mobile: 'Use on your phone', docs: 'Contacts guide',

  tut: {
    label: 'How to use Jobberson', step: 'Step {n} of {total}', prev: 'Back', next: 'Next', finish: 'Get started', close: 'Close',
    ok: 'Done', pending: 'Pending', goTo: 'Go to {tab}',
    steps: [
      { icon: 'spark', title: 'Welcome to Jobberson',
        body: ['Jobberson helps you land projects and jobs with personalized emails, sent from your own Gmail.',
          'Everything runs on your computer: your contacts, emails and replies never leave your device.',
          'In a few steps you\'ll set up your account for your profile. Below you can see what\'s ready and what\'s missing.'] },
      { icon: 'mail', title: 'Connect your Gmail', check: 'gmail',
        body: ['Jobberson uses a Google app password, not your normal password.',
          '1. Turn on 2-Step Verification in your Google account.',
          '2. Create an app password named "Jobberson" and copy the 16-letter code.',
          '3. Paste your Gmail address and that code into the .env file (GMAIL_USER and GMAIL_APP_PASSWORD).',
          'Never share that code with anyone.'],
        links: [['2-Step Verification', 'https://myaccount.google.com/signinoptions/twosv'], ['App passwords', 'https://myaccount.google.com/apppasswords']] },
      { icon: 'user', title: 'Your profile and resumes', check: 'profile',
        body: ['In profile/profile.json, fill in your name, title (Spanish and English), phone, city, portfolio and LinkedIn. That builds the signature of every email.',
          'Copy your resume PDFs into the profile folder and set their names in "cv.es" and "cv.en". The right one is attached based on each company\'s language.'] },
      { icon: 'doc', title: 'Your templates by sector',
        body: ['profile/templates.js holds 12 templates: 6 sectors (marketing, design, architecture, engineering, sales and retail) in Spanish and English.',
          'Replace every [COMPLETA: …] with your real experience: 2 or 3 achievements with numbers that matter to that sector.',
          'The app won\'t let you approve or send while any [COMPLETA: …] is left.'] },
      { icon: 'users', title: 'Build your contact list', check: 'contacts', tab: 'contactos',
        body: ['Add companies by hand or import a list (data/leads.research.json). docs/CONTACTOS.md includes a brief to build it with an AI assistant.',
          'Only use emails the company itself publishes on its website, and keep the source URL. No guessing emails and no LinkedIn scraping.'] },
      { icon: 'edit', title: 'Personalized drafts', tab: 'borradores',
        body: ['Select contacts and press "Generate drafts", or load tailored emails (data/custom-emails.js).',
          'Rewrite the [PERSONALIZA: …] line with something specific about each company: that\'s what gets replies.',
          'If a company has no published email, use "Open form" and "Copy text".'] },
      { icon: 'send', title: 'Approve and send', check: 'sent',
        body: ['Nothing is sent without your click. "Send approved" queues them with a daily limit and a pause between sends.',
          'Start with 20–25 emails a day: Gmail penalizes mass cold sending.',
          'Write Tuesday to Thursday in the morning, and follow up only once after 5–7 days.'] },
      { icon: 'inbox', title: 'Replies and audit', tab: 'respuestas',
        body: ['"Sync Gmail" fetches replies, including from other people at the same company. Auto-replies are flagged separately and don\'t count toward your rate.',
          'If someone replies from another address, log it in Audit. Anyone who replies "no" moves to Do not contact.'] },
      { icon: 'phone', title: 'Take it in your pocket',
        body: ['You can use Jobberson from your phone on the same Wi-Fi: open "Use on your phone" in the footer and scan the QR code.',
          'You can reopen this tutorial anytime with the "?" button in the corner.'] },
    ],
    checks: { gmail: 'Gmail connected', profile: 'Your own profile', cvEs: 'Spanish resume', cvEn: 'English resume', contacts: '{n} contacts', sent: '{n} of {max} sent today' },
  },

  // Audit log entries are stored in Spanish; these show them in English.
  auditActions: {
    'enviado': 'sent', 'error envío': 'send error', 'contactos añadidos': 'contacts added', 'importación investigación': 'research imported',
    'contacto editado': 'contact edited', 'contacto eliminado': 'contact deleted', 'borradores generados': 'drafts generated',
    'correos a medida cargados': 'tailored emails loaded', 'correo editado': 'email edited', 'correo → draft': 'email → draft',
    'correo → approved': 'email → approved', 'borrador eliminado': 'draft deleted', 'encolados': 'queued', 'respuesta': 'reply',
    'respuesta automática': 'auto-reply', 'respuesta registrada a mano': 'reply logged manually',
  },
};

// Mensajes de error del servidor (en español) → inglés.
const SERVER_EN = [
  [/^Gmail no configurado/, 'Gmail is not set up (.env)'],
  [/^Conexión segura con Gmail bloqueada.*/, 'Secure connection to Gmail blocked: an antivirus or proxy is intercepting your email (for example, AVG or Avast Mail Shield). Turn off its email scanning or add an exception for Node.js, then try again.'],
  [/^Sin destinatario/, 'No recipient'],
  [/^Falta completar (.+)/, 'Still to complete: $1'],
  [/^Completa (.+) antes de aprobar/, 'Complete $1 before approving'],
  [/^Contacto marcado como "no contactar"/, 'Contact is marked "do not contact"'],
  [/^Límite diario alcanzado \((\d+)\)/, 'Daily limit reached ($1)'],
  [/^Ya se envió un correo a esta dirección/, 'An email was already sent to this address'],
  [/^No encontrado/, 'Not found'],
  [/^Ya enviado/, 'Already sent'],
  [/^No se puede borrar un correo enviado/, 'A sent email can\'t be deleted'],
  [/^No existe data\/leads\.research\.json/, 'data/leads.research.json does not exist'],
  [/^No hay archivos data\/custom-emails/, 'No data/custom-emails*.js files found'],
  [/^Elige un correo enviado/, 'Pick a sent email'],
  [/^Email del remitente no válido/, 'Invalid sender email'],
];

export const DICTS = { es, en };

export function makeT(lang) {
  const d = DICTS[lang];
  const t = (key, vars) => {
    let v = key.split('.').reduce((o, k) => o?.[k], d);
    if (v === undefined) v = key.split('.').reduce((o, k) => o?.[k], es) ?? key;
    if (typeof v === 'string' && vars) v = v.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
    return v;
  };
  t.lang = lang;
  t.server = (msg) => (lang === 'en' ? SERVER_EN.reduce((m, [re, rep]) => (re.test(m) ? m.replace(re, rep) : m), msg) : msg);
  t.audit = (a) => d.auditActions?.[a] || a;
  t.date = (iso) => (iso ? new Date(iso).toLocaleString(lang === 'es' ? 'es-AR' : 'en-US', { dateStyle: 'short', timeStyle: 'short' }) : '—');
  return t;
}

export const I18n = createContext(makeT('es'));
export const useT = () => useContext(I18n);
