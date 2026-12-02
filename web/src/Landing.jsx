import React, { useEffect, useMemo, useRef, useState } from 'react';
import { I18n, makeT, detectLang, saveLang, useT } from './i18n.js';
import Icon from './icons.jsx';
import Logo from './Logo.jsx';

// Landing pública de Jobberson. El dashboard vive en /app.
// Hero: el trailer en el idioma activo; horizontal en escritorio, vertical (Shorts) en pantallas angostas.
const L = {
  es: {
    goApp: 'Ve a la App', watch: 'Cómo funciona', unmute: 'Activar sonido', mute: 'Silenciar',
    eyebrow: 'Búsqueda de proyectos · 100 % local',
    title: 'Tu próximo proyecto empieza con un correo.',
    lead: 'Encuentra empresas reales, escribe un correo a medida para cada una, envíalo desde tu Gmail y sigue cada respuesta. Todo desde tu computadora.',
    stepsTitle: 'Cuatro pasos, un solo lugar',
    steps: [
      ['users', 'Encuentra', 'Empresas por sector e idioma, solo con emails públicos y la fuente de cada uno.'],
      ['edit', 'Personaliza', 'Plantillas por sector y una línea personal obligatoria. Nada genérico.'],
      ['send', 'Envía', 'Desde tu propio Gmail, con tu CV adjunto, pausas y un tope diario que cuidan tu cuenta.'],
      ['inbox', 'Responde', 'Detecta respuestas de todo el equipo, separa las automáticas y te avisa cuándo hacer seguimiento.'],
    ],
    featTitle: 'Hecho para que te concentres en lo importante',
    feats: [
      ['lock', 'Tus datos se quedan en tu equipo', 'Sin cuentas, sin nube, sin servidores nuestros. Tus contactos y tu contraseña nunca salen de tu computadora.'],
      ['spark', 'NO APIs', 'Sin API keys, sin cuentas de desarrollador ni servidores. Solo tu Gmail y una contraseña de aplicación.'],
      ['doc', 'Configúralo con tu asistente de IA', 'Con Antigravity IDE (Gemini) o Claude Code: analiza tu CV, elige tus sectores y escribe tus plantillas.'],
      ['phone', 'También en tu teléfono', 'Escanea un QR, entra con tu PIN y sigue todo desde el móvil, dentro de tu red.'],
      ['globe', 'Español e inglés', 'La interfaz sigue el idioma de tu sistema, y cada correo sale en el idioma de la empresa.'],
      ['check', 'Envíos responsables', 'Nada sale sin tu clic, nunca dos veces a la misma dirección, y quien dice "no" no vuelve a recibir nada.'],
    ],
    ctaTitle: '¿Listo para escribir tu próximo correo?', ctaLead: 'Abre el dashboard y sigue el tutorial: en unos minutos tienes tu cuenta lista.',
    by: 'Creado por', portfolio: 'Portfolio Three.js', privacy: 'Tus datos se quedan en tu equipo.',
  },
  en: {
    goApp: 'Go to App', watch: 'How it works', unmute: 'Unmute', mute: 'Mute',
    eyebrow: 'Project hunting · 100% local',
    title: 'Your next project starts with an email.',
    lead: 'Find real companies, write a tailored email for each one, send it from your Gmail and track every reply. All from your own computer.',
    stepsTitle: 'Four steps, one place',
    steps: [
      ['users', 'Find', 'Companies by sector and language, only with public emails and the source of each one.'],
      ['edit', 'Personalize', 'Templates by sector plus a required personal line. Nothing generic.'],
      ['send', 'Send', 'From your own Gmail, with your résumé attached, paced sending and a daily cap that protect your account.'],
      ['inbox', 'Reply', 'Catches replies from the whole team, sets auto-replies apart and tells you when to follow up.'],
    ],
    featTitle: 'Built so you can focus on what matters',
    feats: [
      ['lock', 'Your data stays on your device', 'No accounts, no cloud, no servers of ours. Your contacts and password never leave your computer.'],
      ['spark', 'NO APIs', 'No API keys, no developer accounts, no servers. Just your Gmail and an app password.'],
      ['doc', 'Set it up with your AI assistant', 'With Antigravity IDE (Gemini) or Claude Code: it reads your résumé, picks your sectors and writes your templates.'],
      ['phone', 'On your phone, too', 'Scan a QR code, unlock with your PIN and follow everything on mobile, inside your network.'],
      ['globe', 'English and Spanish', 'The interface follows your system language, and every email goes out in the company\'s language.'],
      ['check', 'Responsible sending', 'Nothing goes out without your click, never twice to the same address, and a "no" is never emailed again.'],
    ],
    ctaTitle: 'Ready to write your next email?', ctaLead: 'Open the dashboard and follow the tutorial: your account is ready in minutes.',
    by: 'Created by', portfolio: 'Three.js portfolio', privacy: 'Your data stays on your device.',
  },
};
const CREDIT = { x: 'https://x.com/MoMo3DWorks', portfolio: 'https://yebersonortaportfolio.vercel.app/' };

export default function Landing() {
  const [lang, setLang] = useState(detectLang);
  const t = useMemo(() => makeT(lang), [lang]);
  useEffect(() => { document.documentElement.lang = lang; document.title = lang === 'es' ? 'Jobberson – Tu próximo proyecto empieza con un correo' : 'Jobberson – Your next project starts with an email'; }, [lang]);
  const switchLang = (l) => { setLang(l); saveLang(l); };
  return <I18n.Provider value={t}><Page lang={lang} switchLang={switchLang} /></I18n.Provider>;
}

function useVertical() {
  const q = '(max-aspect-ratio: 3/4), (max-width: 760px)';
  const [v, setV] = useState(() => matchMedia(q).matches);
  useEffect(() => { const m = matchMedia(q); const f = () => setV(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, []);
  return v;
}

function Page({ lang, switchLang }) {
  const c = L[lang];
  const vertical = useVertical();
  const video = useRef(null);
  const [muted, setMuted] = useState(true);
  const src = `/media/hero-${lang}${vertical ? '-v' : ''}`;
  // Al cambiar de idioma o de orientación, el video se recarga y vuelve a sonar solo si el usuario lo había activado.
  useEffect(() => { const v = video.current; if (!v) return; v.muted = muted; v.load(); v.play().catch(() => {}); }, [src]);
  const toggleSound = () => { const v = video.current; v.muted = !v.muted; setMuted(v.muted); if (!v.muted) v.play().catch(() => {}); };

  return (
    <div className="sat-app lp">
      <header className="lp-top">
        <a className="lp-brand" href="/"><Logo size={30} /><b className="sat-brand__title">JOBBERSON</b></a>
        <div className="lp-top__right">
          <div className="mj-lang lp-lang" role="group" aria-label="Idioma / Language">
            {['es', 'en'].map((l) => <button key={l} aria-pressed={lang === l} onClick={() => switchLang(l)} lang={l}>{l.toUpperCase()}</button>)}
          </div>
          <a className="lp-btn lp-btn--primary" href="/app">{c.goApp} <Icon name="right" size={16} /></a>
        </div>
      </header>

      <section className={'lp-hero' + (vertical ? ' is-v' : '')}>
        <div className="lp-hero__glow" style={{ backgroundImage: `url(${src}.jpg)` }} aria-hidden="true" />
        <div className="lp-hero__media">
          <video ref={video} className="lp-hero__video" key={src} autoPlay muted loop playsInline preload="metadata" poster={src + '.jpg'}>
            <source src={src + '.mp4'} type="video/mp4" />
          </video>
          <button className="lp-sound" onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? c.unmute : c.mute} title={muted ? c.unmute : c.mute}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5 6 9H2v6h4l5 4V5z" />{muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
            </svg>
            <span>{muted ? c.unmute : c.mute}</span>
          </button>
        </div>
        <div className="lp-hero__copy">
          <span className="lp-eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p>{c.lead}</p>
          <div className="lp-actions">
            <a className="lp-btn lp-btn--primary lp-btn--lg" href="/app">{c.goApp} <Icon name="right" size={18} /></a>
            <a className="lp-btn lp-btn--ghost lp-btn--lg" href="#como">{c.watch}</a>
          </div>
        </div>
      </section>

      <section className="lp-section" id="como">
        <h2 className="lp-h2">{c.stepsTitle}</h2>
        <ol className="lp-steps">
          {c.steps.map(([icon, title, text], i) => (
            <li key={title} className="sat-glass lp-card" style={{ '--i': i }}>
              <span className="lp-card__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="lp-card__icon"><Icon name={icon} size={24} /></span>
              <h3>{title}</h3><p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="lp-section">
        <h2 className="lp-h2">{c.featTitle}</h2>
        <ul className="lp-feats">
          {c.feats.map(([icon, title, text], i) => (
            <li key={title} className={'sat-glass lp-card lp-feat' + (i === 1 ? ' lp-feat--hl' : '')} style={{ '--i': i }}>
              <span className="lp-card__icon"><Icon name={icon} size={22} /></span>
              <h3>{title}</h3><p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="lp-section lp-cta sat-glass">
        <Logo size={64} />
        <h2>{c.ctaTitle}</h2>
        <p>{c.ctaLead}</p>
        <a className="lp-btn lp-btn--primary lp-btn--lg" href="/app">{c.goApp} <Icon name="right" size={18} /></a>
      </section>

      <footer className="lp-foot">
        <span><Icon name="lock" size={13} /> {c.privacy}</span>
        <span className="mj-credit">
          {c.by} <b>Yeberson Orta</b>
          <a href={CREDIT.x} target="_blank" rel="noreferrer">𝕏 @MoMo3DWorks</a>
          <a href={CREDIT.portfolio} target="_blank" rel="noreferrer">{c.portfolio}</a>
        </span>
      </footer>
    </div>
  );
}
