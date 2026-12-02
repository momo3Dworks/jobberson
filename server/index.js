import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import os from 'node:os';
import QRCode from 'qrcode';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import nodemailer from 'nodemailer';
import { ImapFlow } from 'imapflow';
import { renderEmail, SECTORS, PERSONALIZE_MARK, firma, profile, cvPath, PROFILE_IS_EXAMPLE } from './templates.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'data');
const DB_FILE = path.join(DATA, 'db.json');
const RESEARCH_FILE = path.join(DATA, 'leads.research.json');

const cfg = {
  user: process.env.GMAIL_USER || '',
  pass: (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, ''),
  dailyLimit: Number(process.env.DAILY_LIMIT || 25),
  delaySec: Number(process.env.SEND_DELAY_SECONDS || 90),
  linkedin: process.env.LINKEDIN_URL || profile.linkedin || '',
  port: Number(process.env.PORT || 3001),
};
// Marcadores que bloquean aprobar/enviar: línea personal sin reescribir o hueco de plantilla sin completar.
const pendingMarker = (text) => [PERSONALIZE_MARK, '[COMPLETA:'].find((m) => text.includes(m));

// Un antivirus o proxy que intercepta el correo (p. ej. AVG/Avast Mail Shield) re-firma el certificado de Gmail.
// Nunca se desactiva la verificación TLS: se explica la causa para que el usuario la resuelva.
function tlsHint(e) {
  const code = e?.code || '';
  if (/SELF_SIGNED|UNABLE_TO_VERIFY|CERT_/.test(code) || /self-signed certificate|unable to verify/i.test(e?.message || '')) {
    return new Error('Conexión segura con Gmail bloqueada: un antivirus o proxy está interceptando el correo (por ejemplo, el Mail Shield de AVG o Avast). Desactiva su análisis de correo o añade una excepción para Node.js, y vuelve a intentarlo.');
  }
  return e;
}

const gmailReady = () => Boolean(cfg.user && cfg.pass);

// ---------- tiny JSON "database" ----------
fs.mkdirSync(DATA, { recursive: true });
let db = { contacts: [], emails: [], replies: [], audit: [] };
if (fs.existsSync(DB_FILE)) db = { ...db, ...JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) };

// Respuesta automática por tiempo: llegó menos de 3 minutos después del envío.
function isAutoTiming(e, date) { return !!date && !!e?.sentAt && new Date(date) - new Date(e.sentAt) < 180000; }

// Migración: clasifica las respuestas antiguas y devuelve a "Enviado" los contactos que solo tienen respuesta automática.
for (const r of db.replies) {
  if (r.auto !== undefined) continue;
  r.auto = !r.manual && isAutoTiming(db.emails.find((x) => x.id === r.emailId), r.date);
}
for (const c of db.contacts) {
  const rs = db.replies.filter((r) => r.contactId === c.id);
  if (c.status === 'replied' && rs.length && rs.every((r) => r.auto)) c.status = 'sent';
}
const save = () => {
  fs.writeFileSync(DB_FILE + '.tmp', JSON.stringify(db, null, 2));
  fs.renameSync(DB_FILE + '.tmp', DB_FILE);
};
const id = () => crypto.randomUUID().slice(0, 8);
const now = () => new Date().toISOString();
const log = (action, detail = '') => {
  db.audit.unshift({ ts: now(), action, detail });
  db.audit = db.audit.slice(0, 2000);
};
const norm = (s) => (s || '').trim().toLowerCase();
const domainOf = (url) => norm(url).replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
const sentToday = () => {
  const d = new Date().toDateString();
  return db.emails.filter((e) => e.status === 'sent' && new Date(e.sentAt).toDateString() === d).length;
};

function addContact(c, source) {
  const email = norm(c.email);
  const dom = domainOf(c.website);
  const dupe = db.contacts.find((x) =>
    (email && norm(x.email) === email) || (!email && dom && domainOf(x.website) === dom && !x.email));
  if (dupe) return null;
  const contact = {
    id: id(), company: c.company || '', website: c.website || '',
    sector: SECTORS.includes(c.sector) ? c.sector : 'diseno',
    country: c.country || '', language: c.language === 'en' ? 'en' : 'es',
    contactName: c.contactName || '', contactRole: c.contactRole || '',
    email: c.email || '', emailType: c.emailType || (c.email ? 'role' : 'none'),
    contactUrl: c.contactUrl || '', sourceUrl: c.sourceUrl || '',
    hook: c.hook || '', fitReason: c.fitReason || '', notes: c.notes || '',
    status: 'new', createdAt: now(), source,
  };
  db.contacts.push(contact);
  return contact;
}

// ---------- Gmail ----------
const transporter = () => nodemailer.createTransport({
  service: 'gmail', auth: { user: cfg.user, pass: cfg.pass },
});

async function sendEmail(email) {
  const contact = db.contacts.find((c) => c.id === email.contactId);
  if (!gmailReady()) throw new Error('Gmail no configurado (.env)');
  if (!email.to) throw new Error('Sin destinatario');
  const pend = pendingMarker(email.subject + ' ' + email.body);
  if (pend) throw new Error(`Falta completar ${pend} …]`);
  if (contact?.status === 'do_not_contact') throw new Error('Contacto marcado como "no contactar"');
  if (sentToday() >= cfg.dailyLimit) throw new Error(`Límite diario alcanzado (${cfg.dailyLimit})`);
  if (db.emails.some((e) => e.id !== email.id && e.status === 'sent' && norm(e.to) === norm(email.to)))
    throw new Error('Ya se envió un correo a esta dirección');
  const attachments = [];
  if (email.attachCv) {
    const file = cvPath(email.language);
    if (file && fs.existsSync(file)) attachments.push({ filename: path.basename(file), path: file });
  }
  const info = await transporter().sendMail({
    from: `${profile.name} <${cfg.user}>`,
    to: email.to, subject: email.subject, text: email.body, attachments,
  }).catch((e) => { throw tlsHint(e); });
  email.status = 'sent'; email.sentAt = now(); email.messageId = info.messageId; email.error = '';
  if (contact && contact.status !== 'replied') contact.status = 'sent';
  log('enviado', `${email.to} — ${email.subject}`);
  save();
}

// Background queue: sends "queued" emails one by one, spaced out.
let sending = false;
setInterval(async () => {
  if (sending || !gmailReady()) return;
  const next = db.emails.find((e) => e.status === 'queued');
  if (!next) return;
  sending = true;
  try { await sendEmail(next); } catch (err) {
    if (/Límite diario/.test(err.message)) { /* stay queued until tomorrow */ } else {
      next.status = 'failed'; next.error = err.message; log('error envío', `${next.to}: ${err.message}`); save();
    }
  } finally { sending = false; }
}, cfg.delaySec * 1000);

async function syncReplies() {
  if (!gmailReady()) throw new Error('Gmail no configurado (.env)');
  const sent = db.emails.filter((e) => e.status === 'sent');
  if (!sent.length) return 0;
  const client = new ImapFlow({
    host: 'imap.gmail.com', port: 993, secure: true,
    auth: { user: cfg.user, pass: cfg.pass }, logger: false,
  });
  await client.connect().catch((e) => { throw tlsHint(e); });
  let added = 0;
  const lock = await client.getMailboxLock('INBOX');
  try {
    for (const e of sent) {
      const since = new Date(e.sentAt);
      const c = db.contacts.find((x) => x.id === e.contactId);
      // Remitentes a buscar: el email original, los alternativos registrados y el dominio de la empresa.
      const queries = new Set([norm(e.to), ...(c?.altEmails || []).map(norm)]);
      const dom = norm(e.to).split('@')[1];
      if (dom && !FREE_MAIL.has(dom)) queries.add('@' + dom);
      const uids = new Set();
      for (const q of queries) (await client.search({ from: q, since }, { uid: true }) || []).forEach((u) => uids.add(u));
      if (!uids.size) continue;
      const found = [];
      const refill = [];
      const AUTO_HEADERS = ['auto-submitted', 'x-autoreply', 'x-autorespond', 'precedence'];
      for await (const msg of client.fetch([...uids], { envelope: true, headers: AUTO_HEADERS }, { uid: true })) {
        const prev = db.replies.find((r) => r.messageId === msg.envelope.messageId);
        if (!prev) found.push(msg); else if (!prev.snippet) refill.push([prev, msg.uid]);
      }
      for (const [prev, uid] of refill) prev.snippet = await plainText(client, uid);
      for (const msg of found) {
        const from = msg.envelope.from?.[0]?.address || e.to;
        const snippet = await plainText(client, msg.uid);
        const h = (msg.headers?.toString('utf8') || '').toLowerCase();
        const auto = /auto-submitted: *auto-(replied|generated)|x-autore(ply|spond)|precedence: *(auto_reply|bulk|junk)/.test(h);
        addReply(e, { messageId: msg.envelope.messageId, from, subject: msg.envelope.subject || '', date: msg.envelope.date?.toISOString(), snippet, auto });
        added++;
      }
    }
  } finally { lock.release(); await client.logout(); }
  save();
  return added;
}

// Texto plano ya decodificado (parte 1), sin la cita del correo original. Máx. 600 caracteres.
async function plainText(client, uid) {
  try {
    const { content } = await client.download(String(uid), '1', { uid: true });
    let s = '';
    for await (const chunk of content) { s += chunk.toString('utf8'); if (s.length > 20000) break; }
    s = s.replace(/<[^>]+>/g, ' ');
    const cut = s.search(/\n.*(\bwrote:|\bescribió:|-----Original Message|^>)/im);
    if (cut > 0) s = s.slice(0, cut);
    return s.replace(/\s+/g, ' ').trim().slice(0, 600);
  } catch { return ''; }
}

const FREE_MAIL = new Set(['gmail.com', 'googlemail.com', 'hotmail.com', 'outlook.com', 'live.com', 'yahoo.com', 'icloud.com', 'proton.me', 'protonmail.com', 'aol.com', 'gmx.com']);

// Registra una respuesta (desde la sincronización o a mano) y actualiza el contacto.
function addReply(e, { messageId, from, subject, date, snippet, manual = false, auto = false }) {
  auto = !manual && (auto || isAutoTiming(e, date));
  db.replies.push({
    id: id(), emailId: e.id, contactId: e.contactId, messageId: messageId || `manual-${id()}`,
    from, subject: subject || '', date: date || now(), snippet: snippet || '', read: auto, manual, auto,
  });
  e.replied = true;
  const c = db.contacts.find((x) => x.id === e.contactId);
  if (c) {
    if (norm(from) !== norm(e.to)) c.altEmails = [...new Set([...(c.altEmails || []), norm(from)])];
    if (/^\s*(no|no gracias|no thanks|unsubscribe|stop)\b/i.test(snippet || '')) c.status = 'do_not_contact';
    else if (!auto) c.status = 'replied'; // una respuesta automática no cuenta como respuesta real
  }
  log(manual ? 'respuesta registrada a mano' : auto ? 'respuesta automática' : 'respuesta', `${from} → ${c?.company || e.to}: ${subject || ''}`);
}

// ---------- API ----------
const app = express();
// Sin CORS: la API solo responde al propio dashboard (mismo origen). Así ninguna web externa
// abierta en el navegador puede llamar a localhost para enviar correos.

// ── Acceso desde el móvil ──────────────────────────────────────────────────
// Desde esta computadora (loopback): acceso libre. Desde la red local privada: solo con PIN.
// Desde cualquier otra red (internet): bloqueado siempre.
const ACCESS_FILE = path.join(DATA, 'access.json');
let access = fs.existsSync(ACCESS_FILE) ? JSON.parse(fs.readFileSync(ACCESS_FILE, 'utf8')) : {};
if (!access.pin) {
  access = { pin: String(crypto.randomInt(100000, 1000000)) };
  fs.writeFileSync(ACCESS_FILE, JSON.stringify(access, null, 2));
}
const PIN = String(process.env.ACCESS_PIN || access.pin);
const bareIp = (ip = '') => ip.replace(/^::ffff:/, '');
const isLoopback = (ip) => ['127.0.0.1', '::1'].includes(bareIp(ip));
const isPrivate = (ip) => /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|f[cd]|fe80)/i.test(bareIp(ip));
const hasPinCookie = (req) => (req.headers.cookie || '').split(/;\s*/).includes(`jb_pin=${PIN}`);
const failures = new Map(); // ip → { n, until }: 10 intentos fallidos = 15 minutos bloqueado

const pinPage = (msg = '') => `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0b0d12">
<title>Jobberson</title><style>
body{margin:0;min-height:100dvh;display:grid;place-items:center;background:#0b0d12;color:#eef2f7;font-family:Inter,system-ui,sans-serif}
form{display:grid;gap:14px;width:min(320px,86vw);padding:28px;border-radius:22px;background:#141821;border:1px solid #ffffff1f;box-shadow:0 24px 60px -20px #000}
h1{margin:0;font-size:18px;letter-spacing:.32em}p{margin:0;color:#9aa3b2;font-size:13px;line-height:1.5}
input{font:700 26px/1 ui-monospace,monospace;letter-spacing:.3em;text-align:center;padding:14px;border-radius:12px;border:1px solid #ffffff2e;background:#0b0d12;color:#fff}
button{padding:14px;border:0;border-radius:999px;background:#7dd3fc;color:#0b1a24;font-weight:700;font-size:15px}.e{color:#fbbf24}
</style></head><body><form method="get" action="/"><h1>JOBBERSON</h1>
<p>Ingresa el PIN que aparece en tu computadora (pie de página → "Usar en el móvil").<br>Enter the PIN shown on your computer (footer → "Use on your phone").</p>
${msg ? `<p class="e">${msg}</p>` : ''}<input name="pin" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required autofocus>
<button>Entrar · Enter</button></form></body></html>`;

app.use((req, res, next) => {
  const ip = req.socket.remoteAddress || '';
  if (isLoopback(ip)) return next();
  if (!isPrivate(ip)) return res.status(403).send('Forbidden');
  if (hasPinCookie(req)) return next();
  const f = failures.get(ip);
  if (f?.until > Date.now()) return res.status(429).send(pinPage('Demasiados intentos. Espera 15 minutos. · Too many attempts. Wait 15 minutes.'));
  if (req.query.pin !== undefined) {
    if (String(req.query.pin) === PIN) {
      failures.delete(ip);
      res.setHeader('Set-Cookie', `jb_pin=${PIN}; Path=/; Max-Age=2592000; HttpOnly; SameSite=Strict`);
      log('acceso móvil', bareIp(ip)); save();
      return res.redirect('/app');
    }
    const n = (f?.n || 0) + 1;
    failures.set(ip, { n, until: n >= 10 ? Date.now() + 15 * 60000 : 0 });
    return res.status(401).send(pinPage('PIN incorrecto · Wrong PIN'));
  }
  if (req.path.startsWith('/api')) return res.status(401).json({ error: 'PIN requerido' });
  res.status(401).send(pinPage());
});

app.use(express.json({ limit: '5mb' }));
const wrap = (fn) => (req, res) => Promise.resolve().then(() => fn(req, res)).catch((e) => res.status(400).json({ error: e.message }));

// Direcciones de red local + QR (con el PIN incluido). Solo se entregan a esta computadora.
const VIRTUAL_NIC = /vEthernet|VirtualBox|VMware|WSL|Docker|Hyper-V|Loopback|vboxnet|utun|bridge|tailscale|zerotier/i;
app.get('/api/lan-info', wrap(async (req, res) => {
  if (!isLoopback(req.socket.remoteAddress)) return res.json({ local: false });
  const urls = Object.entries(os.networkInterfaces())
    .filter(([name]) => !VIRTUAL_NIC.test(name))
    .flatMap(([, list]) => list || [])
    .filter((a) => a.family === 'IPv4' && !a.internal && isPrivate(a.address) && !a.address.startsWith('192.168.56.')) // 56.x = VirtualBox
    .sort((a, b) => Number(b.address.startsWith('192.168.')) - Number(a.address.startsWith('192.168.')))
    .map((a) => `http://${a.address}:${cfg.port}`);
  const qr = urls.length
    ? await QRCode.toString(`${urls[0]}/?pin=${PIN}`, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#0b0d12', light: '#ffffff' } })
    : '';
  res.json({ local: true, urls, pin: PIN, qr });
}));

app.get('/api/state', (req, res) => res.json({
  ...db,
  config: {
    gmailReady: gmailReady(), user: cfg.user, dailyLimit: cfg.dailyLimit, sentToday: sentToday(),
    delaySec: cfg.delaySec, researchFile: fs.existsSync(RESEARCH_FILE),
    profileName: profile.name, profileIsExample: PROFILE_IS_EXAMPLE,
    cv: { es: !!cvPath('es') && fs.existsSync(cvPath('es')), en: !!cvPath('en') && fs.existsSync(cvPath('en')) },
  },
}));

app.post('/api/contacts', wrap((req, res) => {
  const list = Array.isArray(req.body) ? req.body : [req.body];
  const added = list.map((c) => addContact(c, 'manual')).filter(Boolean);
  log('contactos añadidos', `${added.length}`); save();
  res.json({ added: added.length });
}));

app.post('/api/import-research', wrap((req, res) => {
  if (!fs.existsSync(RESEARCH_FILE)) throw new Error('No existe data/leads.research.json');
  const list = JSON.parse(fs.readFileSync(RESEARCH_FILE, 'utf8'));
  const added = list.map((c) => addContact(c, 'research')).filter(Boolean);
  log('importación investigación', `${added.length} nuevos de ${list.length}`); save();
  res.json({ added: added.length, total: list.length });
}));

app.patch('/api/contacts/:id', wrap((req, res) => {
  const c = db.contacts.find((x) => x.id === req.params.id);
  if (!c) throw new Error('No encontrado');
  Object.assign(c, req.body, { id: c.id });
  log('contacto editado', c.company); save();
  res.json(c);
}));

app.delete('/api/contacts/:id', wrap((req, res) => {
  const c = db.contacts.find((x) => x.id === req.params.id);
  db.contacts = db.contacts.filter((x) => x.id !== req.params.id);
  db.emails = db.emails.filter((e) => e.contactId !== req.params.id || e.status === 'sent');
  log('contacto eliminado', c?.company); save();
  res.json({ ok: true });
}));

app.post('/api/drafts/generate', wrap((req, res) => {
  const ids = req.body.contactIds || [];
  let n = 0;
  for (const cid of ids) {
    const c = db.contacts.find((x) => x.id === cid);
    if (!c || !c.email || c.status === 'do_not_contact') continue;
    if (db.emails.some((e) => e.contactId === cid && e.status !== 'failed')) continue;
    const r = renderEmail(c, { linkedin: cfg.linkedin });
    db.emails.push({
      id: id(), contactId: cid, to: c.email, ...r, status: 'draft', attachCv: true,
      createdAt: now(), sentAt: null, error: '',
    });
    if (c.status === 'new') c.status = 'drafted';
    n++;
  }
  log('borradores generados', `${n}`); save();
  res.json({ created: n });
}));

// Correos redactados a medida (data/custom-emails.js), emparejados por nombre de empresa.
// Reemplaza solo borradores de plantilla sin tocar; nunca toca aprobados, en cola ni enviados.
app.post('/api/drafts/import-custom', wrap(async (req, res) => {
  const files = fs.readdirSync(DATA).filter((f) => /^custom-emails.*.js$/.test(f));
  if (!files.length) throw new Error('No hay archivos data/custom-emails*.js');
  const list = [];
  for (const f of files) list.push(...(await import(pathToFileURL(path.join(DATA, f)).href + '?t=' + Date.now())).default);
  let created = 0, replaced = 0, skipped = 0;
  for (const item of list) {
    const c = db.contacts.find((x) => norm(x.company) === norm(item.company));
    if (!c || c.status === 'do_not_contact') { skipped++; continue; }
    const existing = db.emails.find((e) => e.contactId === c.id && e.status !== 'failed');
    if (existing && !(existing.status === 'draft' && existing.body.includes(PERSONALIZE_MARK))) { skipped++; continue; }
    if (existing) { db.emails = db.emails.filter((e) => e !== existing); replaced++; } else created++;
    db.emails.push({
      id: id(), contactId: c.id, to: c.email || '', subject: item.subject,
      body: `${item.body}\n\n${firma(c.language, cfg.linkedin)}`,
      language: c.language, sector: c.sector, status: 'draft', attachCv: true, custom: true,
      createdAt: now(), sentAt: null, error: '',
    });
    if (c.status === 'new') c.status = 'drafted';
  }
  log('correos a medida cargados', `${created} nuevos, ${replaced} reemplazados, ${skipped} omitidos`); save();
  res.json({ created, replaced, skipped });
}));

app.patch('/api/emails/:id', wrap((req, res) => {
  const e = db.emails.find((x) => x.id === req.params.id);
  if (!e) throw new Error('No encontrado');
  if (e.status === 'sent') throw new Error('Ya enviado');
  const { subject, body, to, attachCv, status } = req.body;
  const pend = status === 'approved' && pendingMarker((subject ?? e.subject) + ' ' + (body ?? e.body));
  if (pend) throw new Error(`Completa ${pend} …] antes de aprobar`);
  Object.assign(e, Object.fromEntries(Object.entries({ subject, body, to, attachCv, status }).filter(([, v]) => v !== undefined)));
  log(status ? `correo → ${status}` : 'correo editado', e.to); save();
  res.json(e);
}));

app.delete('/api/emails/:id', wrap((req, res) => {
  const e = db.emails.find((x) => x.id === req.params.id);
  if (e?.status === 'sent') throw new Error('No se puede borrar un correo enviado');
  db.emails = db.emails.filter((x) => x.id !== req.params.id);
  log('borrador eliminado', e?.to); save();
  res.json({ ok: true });
}));

app.post('/api/emails/:id/send', wrap(async (req, res) => {
  const e = db.emails.find((x) => x.id === req.params.id);
  if (!e) throw new Error('No encontrado');
  try { await sendEmail(e); } catch (err) {
    e.error = err.message; log('error envío', `${e.to}: ${err.message}`); save(); throw err;
  }
  res.json(e);
}));

app.post('/api/emails/queue-approved', wrap((req, res) => {
  const list = db.emails.filter((e) => e.status === 'approved' && e.to); // los de formulario se copian a mano
  list.forEach((e) => { e.status = 'queued'; });
  log('encolados', `${list.length}`); save();
  res.json({ queued: list.length });
}));

app.post('/api/sync-replies', wrap(async (req, res) => {
  const added = await syncReplies();
  res.json({ added });
}));

// Registrar a mano una respuesta que llegó desde otro correo (otra persona del equipo, otro dominio…).
app.post('/api/replies/manual', wrap((req, res) => {
  const { emailId, from, subject, snippet, date } = req.body;
  const e = db.emails.find((x) => x.id === emailId && x.status === 'sent');
  if (!e) throw new Error('Elige un correo enviado');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(from || '')) throw new Error('Email del remitente no válido');
  addReply(e, { from: from.trim(), subject, snippet, date: date ? new Date(date).toISOString() : undefined, manual: true });
  save();
  res.json({ ok: true });
}));

app.patch('/api/replies/:id', wrap((req, res) => {
  const r = db.replies.find((x) => x.id === req.params.id);
  if (r) Object.assign(r, { read: !!req.body.read }); save();
  res.json(r);
}));

// Serve built dashboard in production (npm start)
const dist = path.join(ROOT, 'web', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.listen(cfg.port, () => {
  console.log(`API en http://localhost:${cfg.port} — Gmail ${gmailReady() ? 'configurado ✔' : 'NO configurado (ver .env)'}`);
});
