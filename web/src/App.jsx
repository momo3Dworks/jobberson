import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { I18n, makeT, detectLang, saveLang, useT } from './i18n.js';
import Icon from './icons.jsx';
import { Tutorial, MobileAccess, ConfirmHost, ask } from './Modals.jsx';
import Logo from './Logo.jsx';
import Loader from './Loader.jsx';
import SectorFunnel from './Funnel.jsx';

const CREDIT = { x: 'https://x.com/MoMo3DWorks', portfolio: 'https://yebersonortaportfolio.vercel.app/' };

const SECTOR_KEYS = ['marketing', 'diseno', 'arquitectura', 'ingenieria', 'ventas', 'retail'];
const CSTATUS_KEYS = ['new', 'drafted', 'sent', 'replied', 'do_not_contact'];
const TABS = ['resumen', 'contactos', 'borradores', 'enviados', 'respuestas', 'auditoria'];
// Cada sección re-tiñe el acento de SATORI (las propiedades @property animan el cambio).
const TAB_HUE = { resumen: 205, contactos: 232, borradores: 290, enviados: 190, respuestas: 158, auditoria: 62 };
const TUTORIAL_KEY = 'jobberson.tutorialDone';

async function api(path, method = 'GET', body) {
  const r = await fetch('/api' + path, {
    method, headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || r.statusText);
  return j;
}

export default function App() {
  const [lang, setLang] = useState(detectLang);
  const t = useMemo(() => makeT(lang), [lang]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const switchLang = (l) => { setLang(l); saveLang(l); };
  return <I18n.Provider value={t}><Shell lang={lang} switchLang={switchLang} /></I18n.Provider>;
}

function Shell({ lang, switchLang }) {
  const t = useT();
  const [s, setS] = useState(null);
  const [tab, setTab] = useState('resumen');
  const [toast, setToast] = useState('');
  const [busy, setBusy] = useState(false);
  const [tutorial, setTutorial] = useState(() => !localStorage.getItem(TUTORIAL_KEY));
  const [mobile, setMobile] = useState(false);

  const load = useCallback(() => api('/state').then(setS).catch((e) => setToast(e.message)), []);
  useEffect(() => { load(); const id = setInterval(load, 15000); return () => clearInterval(id); }, [load]);
  useEffect(() => { if (toast) { const id = setTimeout(() => setToast(''), 5000); return () => clearTimeout(id); } }, [toast]);
  useEffect(() => {
    document.documentElement.style.setProperty('--sat-hue', TAB_HUE[tab]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [tab]);

  const run = async (fn, ok) => {
    setBusy(true);
    try { const r = await fn(); if (ok) setToast(typeof ok === 'function' ? ok(r) : ok); await load(); }
    catch (e) { setToast('⚠ ' + t.server(e.message)); }
    finally { setBusy(false); }
  };
  const closeTutorial = () => { setTutorial(false); localStorage.setItem(TUTORIAL_KEY, '1'); };

  if (!s) return <div className="sat-app mj"><Loader ready={false} /></div>;

  const byId = Object.fromEntries(s.contacts.map((c) => [c.id, c]));
  const drafts = s.emails.filter((e) => ['draft', 'approved', 'queued', 'failed'].includes(e.status));
  const sent = s.emails.filter((e) => e.status === 'sent');
  const unread = s.replies.filter((r) => !r.read && !r.auto).length;
  const counts = { contactos: s.contacts.length, borradores: drafts.length, enviados: sent.length, respuestas: unread || null };
  const c = s.config;

  return (
    <div className="sat-app mj">
      <Loader ready />
      <header className="mj-top">
        <div className="sat-brand">
          <Logo size={36} className="sat-brand__logo" />
          <div>
            <h1 className="sat-brand__title">JOBBERSON</h1>
            <p className="sat-brand__sub">{t('brandSub')} · {c.profileName}</p>
          </div>
        </div>
        <div className="mj-top__right">
          <LangSwitch lang={lang} onChange={switchLang} />
          <div className={'sat-chip mj-status' + (c.gmailReady ? '' : ' sat-chip--fallback')} title={c.gmailReady ? c.user : t('gmailOff')}>
            <span className="sat-chip__dot" />
            {c.gmailReady
              ? <><span className="sat-chip__label">{t('gmail')}</span><span className="sat-chip__sub">{c.user} · {t('today')} {c.sentToday}/{c.dailyLimit}</span></>
              : <><span className="sat-chip__label">{t('gmailOff')}</span><span className="sat-chip__sub">{t('gmailOffSub')}</span></>}
          </div>
        </div>
      </header>

      {(c.profileIsExample || !c.cv?.es || !c.cv?.en) && (
        <button className="sat-glass card mj-setup" onClick={() => setTutorial(true)}>
          <Icon name="alert" size={16} />
          <span>{c.profileIsExample ? t('setupExample')
            : t('setupCv', { langs: [!c.cv?.es && t('langEs'), !c.cv?.en && t('langEn')].filter(Boolean).join(t('nor')) })}</span>
          <span className="mj-setup__cta">{t('openTutorial')} →</span>
        </button>
      )}

      {/* Escritorio: pestañas superiores · Móvil: barra inferior fija */}
      <nav className="sat-glass mj-tabs" aria-label="Secciones">
        {TABS.map((k) => (
          <button key={k} className="sat-tabbar__btn" aria-pressed={tab === k} onClick={() => setTab(k)}>
            {t('tabs.' + k)}{counts[k] ? ` (${counts[k]})` : ''}
          </button>
        ))}
      </nav>
      <nav className="sat-tabbar mj-bottombar" aria-label="Secciones">
        {TABS.map((k) => (
          <button key={k} className="sat-tabbar__btn" aria-pressed={tab === k} onClick={() => setTab(k)}>
            <span className="mj-bottombar__icon">
              <Icon name={k} size={20} />
              {k === 'respuestas' && unread > 0 && <i className="mj-badge">{unread}</i>}
            </span>
            <span className="mj-bottombar__label">{t('tabs.' + k)}</span>
          </button>
        ))}
      </nav>

      <main className="mj-main" key={tab}>
        {tab === 'resumen' && <Resumen s={s} />}
        {tab === 'contactos' && <Contactos s={s} run={run} busy={busy} />}
        {tab === 'borradores' && <Borradores list={drafts} byId={byId} run={run} busy={busy} cfg={c} />}
        {tab === 'enviados' && <Enviados list={sent} byId={byId} replies={s.replies} />}
        {tab === 'respuestas' && <Respuestas s={s} byId={byId} run={run} busy={busy} />}
        {tab === 'auditoria' && <Auditoria s={s} byId={byId} run={run} busy={busy} />}
      </main>

      <Footer lang={lang} switchLang={switchLang} onTutorial={() => setTutorial(true)} onMobile={() => setMobile(true)} />

      {!tutorial && (
        <button className="sat-icon-btn mj-help" onClick={() => setTutorial(true)} aria-label={t('openTutorial')} title={t('openTutorial')}>
          <Icon name="help" size={18} />
        </button>
      )}
      <ConfirmHost />
      <Tutorial open={tutorial} onClose={closeTutorial} s={s} goTab={setTab} />
      <MobileAccess open={mobile} onClose={() => setMobile(false)} />

      {toast && (
        <div className="sat-toast-region mj-toast-region" role="status">
          <div className="sat-toast" onClick={() => setToast('')}><p className="sat-toast__text">{toast}</p></div>
        </div>
      )}
    </div>
  );
}

function LangSwitch({ lang, onChange }) {
  return (
    <div className="mj-lang" role="group" aria-label="Idioma / Language">
      {['es', 'en'].map((l) => (
        <button key={l} aria-pressed={lang === l} onClick={() => onChange(l)} lang={l}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

function Footer({ lang, switchLang, onTutorial, onMobile }) {
  const t = useT();
  return (
    <footer className="mj-footer">
      <div className="mj-footer__glow" aria-hidden="true" />
      <div className="mj-footer__grid">
        <div className="mj-footer__brand">
          <div className="mj-footer__logo"><Logo size={30} /><b className="sat-brand__title">JOBBERSON</b></div>
          <p>{t('footerTag')}</p>
          <p className="mj-footer__privacy"><Icon name="lock" size={13} /> {t('footerPrivacy')}</p>
        </div>
        <nav className="mj-footer__links">
          <button onClick={onTutorial}><Icon name="help" size={15} /> {t('tutorial')}</button>
          <button onClick={onMobile}><Icon name="phone" size={15} /> {t('mobile')}</button>
          <LangSwitch lang={lang} onChange={switchLang} />
        </nav>
      </div>
      <div className="mj-footer__base">
        <span>© {new Date().getFullYear()} Jobberson · {t('footerMade')}</span>
        <span className="mj-credit">
          {t('createdBy')} <b>Yeberson Orta</b>
          <a href={CREDIT.x} target="_blank" rel="noreferrer" aria-label="X (Twitter) @MoMo3DWorks" title="@MoMo3DWorks">
            <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            @MoMo3DWorks
          </a>
          <a href={CREDIT.portfolio} target="_blank" rel="noreferrer" title={t('portfolio3d')}>
            <Icon name="external" size={12} /> {t('portfolio3d')}
          </a>
        </span>
      </div>
    </footer>
  );
}

function Heading({ code, title }) {
  return <div className="sat-panel__header mj-heading"><span className="sat-panel__code">{code}</span><h2 className="sat-panel__title">{title}</h2></div>;
}

function Resumen({ s }) {
  const t = useT();
  const sent = s.emails.filter((e) => e.status === 'sent');
  const replied = new Set(s.replies.filter((r) => !r.auto).map((r) => r.contactId)).size;
  const rate = sent.length ? Math.round((replied / sent.length) * 100) : 0;
  const kpis = [
    ['contacts', s.contacts.length], ['withEmail', s.contacts.filter((c) => c.email).length],
    ['drafts', s.emails.filter((e) => e.status !== 'sent').length], ['sent', sent.length],
    ['replies', replied], ['rate', rate + '%'],
  ];
  return (
    <>
      <div className="kpis">{kpis.map(([k, v], n) => (
        <div className="sat-glass kpi" key={k} style={{ '--i': n }}><span className="sat-panel__title">{t('kpi.' + k)}</span><b className="sat-climate__clock">{v}</b></div>
      ))}</div>
      <Heading code="01" title={t('funnel')} />
      <SectorFunnel contacts={s.contacts} replies={s.replies} />
      <Heading code="02" title={t('workflow')} />
      <ol className="sat-glass steps">
        {t('steps').map(([b, rest]) => <li key={b}><b>{b}</b> {rest}</li>)}
      </ol>
    </>
  );
}

const EMPTY = { company: '', website: '', sector: 'diseno', language: 'es', country: '', contactName: '', contactRole: '', email: '', sourceUrl: '', hook: '' };

function Contactos({ s, run, busy }) {
  const t = useT();
  const [f, setF] = useState({ sector: '', status: '', q: '' });
  const [sel, setSel] = useState(new Set());
  const [form, setForm] = useState(null);
  const [edit, setEdit] = useState(null);

  const list = useMemo(() => s.contacts.filter((c) =>
    (!f.sector || c.sector === f.sector) && (!f.status || c.status === f.status) &&
    (!f.q || JSON.stringify(c).toLowerCase().includes(f.q.toLowerCase()))), [s.contacts, f]);
  const toggle = (id) => setSel((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const generate = () => run(() => api('/drafts/generate', 'POST', { contactIds: [...sel] }), (r) => { setSel(new Set()); return t('draftsCreated', { n: r.created }); });

  return (
    <>
      <div className="toolbar">
        <input className="mj-search" type="search" placeholder={t('search')} value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} />
        <select value={f.sector} onChange={(e) => setF({ ...f, sector: e.target.value })}>
          <option value="">{t('allSectors')}</option>{SECTOR_KEYS.map((k) => <option key={k} value={k}>{t('sectors.' + k)}</option>)}
        </select>
        <select value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
          <option value="">{t('allStatus')}</option>{CSTATUS_KEYS.map((k) => <option key={k} value={k}>{t('cstatus.' + k)}</option>)}
        </select>
        <span className="grow" />
        {s.config.researchFile && <button disabled={busy} onClick={() => run(() => api('/import-research', 'POST'), (r) => t('imported', r))}>{t('importResearch')}</button>}
        <button onClick={() => setForm({ ...EMPTY })}>{t('addContact')}</button>
        <button className="primary mj-fab-action" data-show={sel.size > 0} disabled={busy || !sel.size} onClick={generate}>
          {t('generate')} ({sel.size})
        </button>
      </div>

      {form && (
        <div className="sat-glass card form">
          <h3>{t('newContact')}</h3>
          <ContactFields v={form} set={setForm} />
          <div className="row"><button onClick={() => setForm(null)}>{t('cancel')}</button>
            <button className="primary" disabled={!form.company} onClick={() => run(() => api('/contacts', 'POST', form), t('contactAdded')).then(() => setForm(null))}>{t('save')}</button></div>
        </div>
      )}

      <table className="sat-glass mj-cards">
        <thead><tr>
          <th><input type="checkbox" aria-label="Todos" checked={list.length > 0 && list.every((c) => sel.has(c.id))}
            onChange={(e) => setSel(e.target.checked ? new Set(list.filter((c) => c.email).map((c) => c.id)) : new Set())} /></th>
          <th>{t('company')}</th><th>{t('sector')}</th><th>{t('language')}</th><th>{t('contact')}</th><th>{t('email')}</th><th>{t('status')}</th><th></th>
        </tr></thead>
        <tbody>{list.map((c) => (
          <React.Fragment key={c.id}>
            <tr className={(edit?.id === c.id ? 'editing ' : '') + (sel.has(c.id) ? 'is-selected' : '')}>
              <td className="mj-card-check"><input type="checkbox" aria-label={c.company} disabled={!c.email} checked={sel.has(c.id)} onChange={() => toggle(c.id)} /></td>
              <td className="mj-card-title"><b>{c.company}</b>{c.website && <a className="muted" href={c.website} target="_blank" rel="noreferrer"> ↗</a>}<div className="muted small">{c.country}</div></td>
              <td data-label={t('sector')}>{t('sectors.' + c.sector)}</td>
              <td data-label={t('language')}>{c.language.toUpperCase()}</td>
              <td data-label={t('contact')}>{c.contactName || <span className="muted">—</span>}<div className="muted small">{c.contactRole}</div></td>
              <td data-label={t('email')} className="mj-break">{c.email || (c.contactUrl ? <a href={c.contactUrl} target="_blank" rel="noreferrer">{t('form')} ↗</a> : <span className="muted">—</span>)}
                {c.sourceUrl && <div className="small"><a className="muted" href={c.sourceUrl} target="_blank" rel="noreferrer">{t('source')}</a></div>}</td>
              <td data-label={t('status')}><span className={'pill ' + c.status}>{t('cstatus.' + c.status)}</span></td>
              <td className="actions mj-card-wide"><button onClick={() => setEdit(edit?.id === c.id ? null : { ...c })}>{t('edit')}</button></td>
            </tr>
            {edit?.id === c.id && (
              <tr className="mj-card-editor"><td colSpan={8}><div className="sat-glass card form">
                <ContactFields v={edit} set={setEdit} />
                <label>{t('notes')}<textarea rows={2} value={edit.notes || ''} onChange={(e) => setEdit({ ...edit, notes: e.target.value })} /></label>
                {c.fitReason && <p className="muted small">{t('whyFit')}: {c.fitReason}</p>}
                <div className="row">
                  <button className="danger" onClick={() => ask({ title: t('askDeleteTitle'), message: t('confirmDelete', { name: c.company }), confirm: t('del'), danger: true }).then((ok) => ok && run(() => api('/contacts/' + c.id, 'DELETE'), t('deleted')).then(() => setEdit(null)))}>{t('del')}</button>
                  <button onClick={() => run(() => api('/contacts/' + c.id, 'PATCH', { status: 'do_not_contact' }), t('dncDone')).then(() => setEdit(null))}>{t('dnc')}</button>
                  <span className="grow" />
                  <button onClick={() => setEdit(null)}>{t('cancel')}</button>
                  <button className="primary" onClick={() => run(() => api('/contacts/' + c.id, 'PATCH', edit), t('saved')).then(() => setEdit(null))}>{t('save')}</button>
                </div>
              </div></td></tr>
            )}
          </React.Fragment>
        ))}</tbody>
      </table>
      {!list.length && <p className="empty">{t('noContacts')}</p>}
    </>
  );
}

function ContactFields({ v, set }) {
  const t = useT();
  const fld = (k, props = {}) => <label>{t('f.' + k)}<input value={v[k] || ''} onChange={(e) => set({ ...v, [k]: e.target.value })} {...props} /></label>;
  return (
    <div className="grid">
      {fld('company')}{fld('website', { type: 'url' })}
      <label>{t('sector')}<select value={v.sector} onChange={(e) => set({ ...v, sector: e.target.value })}>{SECTOR_KEYS.map((k) => <option key={k} value={k}>{t('sectors.' + k)}</option>)}</select></label>
      <label>{t('language')}<select value={v.language} onChange={(e) => set({ ...v, language: e.target.value })}><option value="es">{t('spanish')}</option><option value="en">{t('english')}</option></select></label>
      {fld('contactName')}{fld('contactRole')}
      {fld('email', { type: 'email', inputMode: 'email' })}{fld('sourceUrl', { type: 'url' })}
      {fld('country')}
      <label className="wide">{t('f.hook')}<input value={v.hook || ''} onChange={(e) => set({ ...v, hook: e.target.value })} /></label>
    </div>
  );
}

function Borradores({ list, byId, run, busy, cfg }) {
  const t = useT();
  const [open, setOpen] = useState(null);
  const approved = list.filter((e) => e.status === 'approved' && e.to).length;
  const withEmail = list.filter((e) => e.to), viaForm = list.filter((e) => !e.to);
  const [kind, setKind] = useState('email');
  const shown = kind === 'email' ? withEmail : viaForm;
  return (
    <>
      <div className="mj-split" role="tablist">
        <button role="tab" aria-selected={kind === 'email'} onClick={() => setKind('email')}>{t('withEmailTab')} <b>{withEmail.length}</b></button>
        <button role="tab" aria-selected={kind === 'form'} onClick={() => setKind('form')}>{t('viaFormTab')} <b>{viaForm.length}</b></button>
      </div>
      {kind === 'form' && <p className="muted mj-help-text" style={{ marginTop: 0 }}>{t('viaFormHelp')}</p>}
      <div className="toolbar">
        <span className="muted mj-help-text">{t('draftsHelp', { s: cfg.delaySec })}</span>
        <span className="grow" />
        <button disabled={busy} onClick={() => run(() => api('/drafts/import-custom', 'POST'), (r) => t('customLoaded', r))}>{t('loadCustom')}</button>
        <button className="primary mj-fab-action" data-show={approved > 0} disabled={busy || !approved || !cfg.gmailReady}
          onClick={() => ask({ title: t('askQueueTitle'), message: t('confirmQueue', { n: approved }), confirm: t('sendApproved') }).then((ok) => ok && run(() => api('/emails/queue-approved', 'POST'), (r) => t('queued', { n: r.queued })))}>
          {t('sendApproved')} ({approved})
        </button>
      </div>
      {shown.map((e) => {
        const c = byId[e.contactId] || {};
        const isOpen = open?.id === e.id;
        return (
          <div className={'sat-glass card mail' + (isOpen ? ' is-open' : '')} key={e.id}>
            <button className="mailhead" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : { ...e })}>
              <span className={'pill ' + e.status}>{t('estatus.' + e.status)}</span>
              <b>{c.company}</b><span className="muted mj-break">{e.to || t('noEmailForm')}</span>
              {e.custom && <span className="pill sent">{t('custom')}</span>}
              <span className="grow" /><span className="muted small">{t('sectors.' + e.sector)} · {e.language.toUpperCase()}</span>
            </button>
            {!isOpen && <div className="subject">{e.subject}</div>}
            {e.error && <div className="err">{t.server(e.error)}</div>}
            {isOpen && (
              <div className="editor">
                <label>{t('to')}<input type="email" inputMode="email" value={open.to} onChange={(x) => setOpen({ ...open, to: x.target.value })} /></label>
                <label>{t('subject')}<input value={open.subject} onChange={(x) => setOpen({ ...open, subject: x.target.value })} /></label>
                <label>{t('message')}<textarea rows={18} value={open.body} onChange={(x) => setOpen({ ...open, body: x.target.value })} /></label>
                <label className="check"><input type="checkbox" checked={open.attachCv} onChange={(x) => setOpen({ ...open, attachCv: x.target.checked })} /> {t('attachCv', { doc: e.language === 'en' ? t('cvEn') : t('cvEs') })}</label>
                {!open.to && (
                  <div className="row">
                    <span className="muted">{t('formHelp')}</span>
                    {(c.contactUrl || c.website) && <a href={c.contactUrl || c.website} target="_blank" rel="noreferrer">{t('openForm')}</a>}
                    <button onClick={() => navigator.clipboard.writeText(`${open.subject}\n\n${open.body}`).then(() => run(async () => {}, t('copied')))}>{t('copyText')}</button>
                  </div>
                )}
                <div className="row mj-editor-actions">
                  <button className="danger" onClick={() => run(() => api('/emails/' + e.id, 'DELETE'), t('draftDeleted'))}>{t('del')}</button>
                  <span className="grow" />
                  <button onClick={() => run(() => api('/emails/' + e.id, 'PATCH', { ...open, status: 'draft' }), t('saved'))}>{t('save')}</button>
                  <button onClick={() => run(() => api('/emails/' + e.id, 'PATCH', { ...open, status: 'approved' }), t('approved')).then(() => setOpen(null))}>{t('approve')}</button>
                  <button className="primary" disabled={busy || !cfg.gmailReady || !open.to}
                    onClick={() => ask({ title: t('askSendTitle'), message: t('confirmSend', { to: open.to }), confirm: t('sendNow'), doneMessage: t('sentTo', { to: open.to }), action: async () => { await api('/emails/' + e.id, 'PATCH', open); await api('/emails/' + e.id + '/send', 'POST'); } }).then((ok) => ok && run(async () => {}).then(() => setOpen(null)))}>
                    {t('sendNow')}
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
      {!shown.length && <p className="empty">{list.length ? t('noDraftsHere') : t('noDrafts')}</p>}
    </>
  );
}

function Enviados({ list, byId, replies }) {
  const t = useT();
  const [open, setOpen] = useState(null);
  const sorted = [...list].sort((a, b) => b.sentAt.localeCompare(a.sentAt));
  const daysSince = (d) => Math.floor((Date.now() - new Date(d)) / 864e5);
  return (
    <>
      <table className="sat-glass mj-cards">
        <thead><tr><th>{t('date')}</th><th>{t('company')}</th><th>{t('to')}</th><th>{t('subject')}</th><th>{t('status')}</th></tr></thead>
        <tbody>{sorted.map((e) => {
          const rep = replies.some((r) => r.emailId === e.id && !r.auto);
          const d = daysSince(e.sentAt);
          return (
            <React.Fragment key={e.id}>
              <tr className="click" onClick={() => setOpen(open === e.id ? null : e.id)}>
                <td data-label={t('date')} className="mj-card-meta">{t.date(e.sentAt)}</td>
                <td className="mj-card-title"><b>{byId[e.contactId]?.company}</b></td>
                <td data-label={t('to')} className="mj-break">{e.to}</td>
                <td data-label={t('subject')}>{e.subject}</td>
                <td data-label={t('status')}>{rep ? <span className="pill replied">{t('replied')}</span> : d >= 5 ? <span className="pill failed">{t('followUp', { d })}</span> : <span className="pill sent">{t('waiting', { d })}</span>}</td>
              </tr>
              {open === e.id && <tr className="mj-card-editor"><td colSpan={5}><pre className="body">{e.body}</pre></td></tr>}
            </React.Fragment>
          );
        })}</tbody>
      </table>
      {!list.length && <p className="empty">{t('noSent')}</p>}
    </>
  );
}

function Respuestas({ s, byId, run, busy }) {
  const t = useT();
  const list = [...s.replies].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <div className="toolbar">
        <span className="muted mj-help-text">{t('repliesHelp')}</span>
        <span className="grow" />
        <button className="primary" disabled={busy || !s.config.gmailReady} onClick={() => run(() => api('/sync-replies', 'POST'), (r) => t('newReplies', { n: r.added }))}>{t('sync')}</button>
      </div>
      {list.map((r) => (
        <div className={'sat-glass card reply ' + (r.read ? '' : 'unread')} key={r.id}>
          <div className="mailhead">
            <b>{byId[r.contactId]?.company || r.from}</b><span className="muted mj-break">{r.from}</span>
            {r.manual && <span className="pill">{t('manual')}</span>}{r.auto && <span className="pill">{t('auto')}</span>}
            <span className="grow" /><span className="muted small">{t.date(r.date)}</span>
          </div>
          <div className="subject">{r.subject}</div>
          <p>{r.snippet}</p>
          <div className="row">
            <a href={`https://mail.google.com/mail/u/0/#search/from%3A${encodeURIComponent(r.from)}`} target="_blank" rel="noreferrer">{t('openGmail')}</a>
            <span className="grow" />
            <button onClick={() => run(() => api('/replies/' + r.id, 'PATCH', { read: !r.read }))}>{r.read ? t('markUnread') : t('markRead')}</button>
          </div>
        </div>
      ))}
      {!list.length && <p className="empty">{t('noReplies')}</p>}
    </>
  );
}

const EMPTY_REPLY = { emailId: '', from: '', subject: '', snippet: '', date: '' };

function Auditoria({ s, byId, run, busy }) {
  const t = useT();
  const [f, setF] = useState(EMPTY_REPLY);
  const sent = s.emails.filter((e) => e.status === 'sent')
    .sort((a, b) => (byId[a.contactId]?.company || '').localeCompare(byId[b.contactId]?.company || ''));
  const set = (k) => (ev) => setF({ ...f, [k]: ev.target.value });
  return (
    <>
      <Heading code="01" title={t('manualTitle')} />
      <div className="sat-glass card form">
        <p className="muted small" style={{ marginTop: 0 }}>{t('manualHelp')}</p>
        <div className="grid">
          <label>{t('sentEmail')}
            <select value={f.emailId} onChange={set('emailId')}>
              <option value="">{t('pickCompany')}</option>
              {sent.map((e) => <option key={e.id} value={e.id}>{byId[e.contactId]?.company} — {e.to}</option>)}
            </select>
          </label>
          <label>{t('repliedFrom')}<input type="email" inputMode="email" placeholder="persona@empresa.com" value={f.from} onChange={set('from')} /></label>
          <label>{t('date')}<input type="datetime-local" value={f.date} onChange={set('date')} /></label>
          <label className="wide">{t('subject')}<input value={f.subject} onChange={set('subject')} /></label>
          <label className="wide">{t('replySummary')}<textarea rows={3} value={f.snippet} onChange={set('snippet')} /></label>
        </div>
        <div className="row">
          <span className="grow" />
          <button className="primary" disabled={busy || !f.emailId || !f.from}
            onClick={() => run(() => api('/replies/manual', 'POST', f), t('replyRegistered')).then(() => setF(EMPTY_REPLY))}>
            {t('registerReply')}
          </button>
        </div>
      </div>

      <Heading code="02" title={t('activity')} />
      <table className="sat-glass mj-cards">
        <thead><tr><th>{t('date')}</th><th>{t('action')}</th><th>{t('detail')}</th></tr></thead>
        <tbody>{s.audit.map((a, i) => (
          <tr key={i}>
            <td data-label={t('date')} className="mj-card-meta">{t.date(a.ts)}</td>
            <td className="mj-card-title"><b>{t.audit(a.action)}</b></td>
            <td className="mj-card-wide mj-break">{a.detail}</td>
          </tr>
        ))}</tbody>
      </table>
    </>
  );
}
