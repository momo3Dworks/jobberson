import React, { useEffect, useRef, useState } from 'react';
import Icon from './icons.jsx';
import { useT } from './i18n.js';

// Modal base sobre <dialog> nativo: foco atrapado, Esc para cerrar y ::backdrop como overlay.
export function Modal({ open, onClose, label, className = '', children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      d.querySelector("[data-autofocus]")?.focus(); // la acción principal, no la X
    }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={'mj-modal ' + className} aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      {open && children}
    </dialog>
  );
}

function CloseX({ onClose }) {
  const t = useT();
  return (
    <button className="sat-icon-btn mj-modal__x" onClick={onClose} aria-label={t('tut.close')} title={t('tut.close')}>
      <Icon name="close" size={18} />
    </button>
  );
}

// Estado real de la cuenta, para que el tutorial se adapte al perfil de cada persona.
function checksFor(kind, s, t) {
  const c = s.config;
  const all = {
    gmail: [[t('tut.checks.gmail'), c.gmailReady]],
    profile: [[t('tut.checks.profile'), !c.profileIsExample], [t('tut.checks.cvEs'), !!c.cv?.es], [t('tut.checks.cvEn'), !!c.cv?.en]],
    contacts: [[t('tut.checks.contacts', { n: s.contacts.length }), s.contacts.length > 0]],
    sent: [[t('tut.checks.sent', { n: c.sentToday, max: c.dailyLimit }), c.gmailReady]],
  };
  if (kind === 'summary') return [...all.gmail, ...all.profile, ...all.contacts];
  return all[kind] || [];
}

export function Tutorial({ open, onClose, s, goTab }) {
  const t = useT();
  const steps = t('tut.steps');
  const [i, setI] = useState(0);
  const touch = useRef(null);
  useEffect(() => { if (open) setI(0); }, [open]);

  const last = i === steps.length - 1;
  const go = (d) => setI((x) => Math.min(steps.length - 1, Math.max(0, x + d)));
  useEffect(() => {
    if (!open) return undefined;
    const k = (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, steps.length]);

  const st = steps[i] || steps[0];
  const checks = checksFor(i === 0 ? 'summary' : st.check, s, t);

  return (
    <Modal open={open} onClose={onClose} label={t('tut.label')} className="mj-tutorial">
      <div className="mj-modal__inner"
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
          if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
        }}>
        <header className="mj-modal__head">
          <span className="sat-panel__code">{String(i + 1).padStart(2, '0')}</span>
          <span className="sat-panel__title">{t('tut.label')}</span>
          <span className="grow" />
          <span className="mj-modal__count">{t('tut.step', { n: i + 1, total: steps.length })}</span>
          <CloseX onClose={onClose} />
        </header>

        <div className="mj-progress" role="tablist">
          {steps.map((x, n) => (
            <button key={n} role="tab" aria-selected={n === i} aria-label={x.title}
              className={'mj-progress__dot' + (n === i ? ' is-on' : n < i ? ' is-done' : '')} onClick={() => setI(n)} />
          ))}
        </div>

        <section className="mj-step" key={i}>
          <div className="mj-step__icon"><Icon name={st.icon} size={30} /></div>
          <h2 className="mj-step__title">{st.title}</h2>
          {st.body.map((p, n) => <p key={n}>{p}</p>)}
          {st.links && (
            <div className="mj-step__links">
              {st.links.map(([l, href]) => <a key={href} className="sat-link-btn" href={href} target="_blank" rel="noreferrer">{l} <Icon name="external" size={12} /></a>)}
            </div>
          )}
          {checks.length > 0 && (
            <ul className="mj-checks">
              {checks.map(([l, ok]) => (
                <li key={l} className={ok ? 'ok' : 'pending'}>
                  <Icon name={ok ? 'check' : 'alert'} size={14} /> {l} <span>{ok ? t('tut.ok') : t('tut.pending')}</span>
                </li>
              ))}
            </ul>
          )}
          {st.tab && (
            <button className="mj-step__go" onClick={() => { goTab(st.tab); onClose(); }}>
              {t('tut.goTo', { tab: t('tabs.' + st.tab) })} <Icon name="right" size={14} />
            </button>
          )}
        </section>

        <footer className="mj-modal__foot">
          <button onClick={onClose}>{t('tut.close')}</button>
          <span className="grow" />
          <button className="sat-icon-btn" onClick={() => go(-1)} disabled={i === 0} aria-label={t('tut.prev')} title={t('tut.prev')}>
            <Icon name="left" size={18} />
          </button>
          {last
            ? <button className="primary" onClick={onClose}>{t('tut.finish')}</button>
            : <button data-autofocus className="sat-icon-btn mj-next" onClick={() => go(1)} aria-label={t('tut.next')} title={t('tut.next')}><Icon name="right" size={18} /></button>}
        </footer>
      </div>
    </Modal>
  );
}

export function MobileAccess({ open, onClose }) {
  const t = useT();
  const [info, setInfo] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    if (!open) return;
    setInfo(null); setErr('');
    fetch('/api/lan-info').then((r) => r.json()).then(setInfo).catch((e) => setErr(e.message));
  }, [open]);

  return (
    <Modal open={open} onClose={onClose} label={t('mobileTitle')} className="mj-mobile-modal">
      <div className="mj-modal__inner">
        <header className="mj-modal__head">
          <Icon name="phone" size={16} className="sat-panel__icon" />
          <span className="sat-panel__title">{t('mobileTitle')}</span>
          <span className="grow" />
          <CloseX onClose={onClose} />
        </header>
        <section className="mj-step">
          <p>{t('mobileIntro')}</p>
          {err && <p className="err">{err}</p>}
          {info && !info.local && <p className="mj-note">{t('mobileRemote')}</p>}
          {info?.local && !info.urls.length && <p className="mj-note">{t('mobileNoLan')}</p>}
          {info?.local && info.urls.length > 0 && (
            <div className="mj-qr-wrap">
              <div className="mj-qr" dangerouslySetInnerHTML={{ __html: info.qr }} />
              <div className="mj-qr-side">
                <span className="sat-panel__title">{t('mobilePin')}</span>
                <b className="mj-pin">{info.pin}</b>
                <span className="sat-panel__title">{t('mobileUrl')}</span>
                {info.urls.map((u) => <code key={u} className="mj-url">{u}</code>)}
              </div>
            </div>
          )}
          <p className="muted small"><Icon name="lock" size={12} /> {t('mobileFirewall')}</p>
          <p className="muted small">{t('mobileTip')}</p>
        </section>
        <footer className="mj-modal__foot">
          <span className="grow" />
          <button data-autofocus className="primary" onClick={onClose}>{t('tut.close')}</button>
        </footer>
      </div>
    </Modal>
  );
}

// ── Confirmación con nuestros estilos (reemplaza window.confirm) ─────────────────────────
// Uso: ask({ title, message, confirm, danger }).then((ok) => ok && hacerAlgo())
let pushConfirm = null;
export function ask(opts) {
  return new Promise((resolve) => (pushConfirm ? pushConfirm({ ...opts, resolve }) : resolve(window.confirm(opts.message))));
}

export function ConfirmHost() {
  const t = useT();
  const [q, setQ] = useState(null);
  const [phase, setPhase] = useState('ask'); // ask | busy | done | error
  const [err, setErr] = useState('');
  useEffect(() => { pushConfirm = (x) => { setPhase('ask'); setErr(''); setQ(x); }; return () => { pushConfirm = null; }; }, []);
  const close = (v) => { q?.resolve(v); setQ(null); };
  // Con 'action', el modal ejecuta la acción, muestra el resultado y se cierra solo.
  const confirm = async () => {
    if (!q.action) return close(true);
    setPhase('busy');
    try {
      await q.action();
      setPhase('done');
      setTimeout(() => close(true), 1600);
    } catch (e) {
      setErr(t.server(e.message)); setPhase('error');
    }
  };
  const busy = phase === 'busy' || phase === 'done';
  const icon = phase === 'done' ? 'check' : phase === 'error' ? 'alert' : (q?.icon || (q?.danger ? 'alert' : 'send'));
  return (
    <Modal open={!!q} onClose={() => !busy && close(phase === 'done')} label={q?.title || ''} className={'mj-confirm mj-confirm--' + phase}>
      {q && (
        <div className="mj-modal__inner">
          <section className="mj-step mj-confirm__body" aria-live="polite">
            <div className={'mj-step__icon mj-confirm__icon' + (q.danger || phase === 'error' ? ' mj-confirm__icon--danger' : '') + (phase === 'done' ? ' mj-confirm__icon--ok' : '')} key={icon}>
              <Icon name={icon} size={phase === 'done' ? 34 : 26} />
            </div>
            <h2 className="mj-step__title">{phase === 'done' ? (q.doneTitle || t('sentOkTitle')) : phase === 'error' ? t('sendFailed') : q.title}</h2>
            <p>{phase === 'error' ? err : phase === 'done' ? (q.doneMessage || q.message) : q.message}</p>
          </section>
          <footer className="mj-modal__foot">
            <span className="grow" />
            {phase === 'error'
              ? <button data-autofocus className="primary" onClick={() => close(false)}>{t('tut.close')}</button>
              : <>
                  <button disabled={busy} onClick={() => close(false)}>{t('cancel')}</button>
                  <button data-autofocus disabled={busy} className={(q.danger ? 'danger mj-confirm__danger' : 'primary') + (phase === 'busy' ? ' is-busy' : '')} onClick={confirm}>
                    {phase === 'busy' ? <><span className="mj-spin" aria-hidden="true" />{q.busyLabel || t('sending')}</> : phase === 'done' ? <><Icon name="check" size={16} /> {q.doneTitle || t('sentOkTitle')}</> : q.confirm}
                  </button>
                </>}
          </footer>
        </div>
      )}
    </Modal>
  );
}
