import React, { useMemo, useState } from 'react';
import { useT } from './i18n.js';

// Embudo por sector.
//   1) Flujo general Contactos → Enviados → Respondieron, con tasas de conversión (lo que los KPI no dicen).
//   2) Una barra segmentada por sector (respondieron | enviados sin respuesta | sin enviar), que suma sus contactos,
//      sobre una escala compartida y ordenada de mayor a menor.
// Color: un solo tono secuencial (el acento de SATORI); más claro = etapa más avanzada (modo oscuro).
// Validado con dataviz/validate_palette.js sobre la superficie #121821: contraste ≥ 3:1 y ΔE ≥ 16.8 entre pasos.
const SECTOR_KEYS = ['marketing', 'diseno', 'arquitectura', 'ingenieria', 'ventas', 'retail'];
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

export default function SectorFunnel({ contacts, replies }) {
  const t = useT();
  const [view, setView] = useState('chart');
  const [tip, setTip] = useState(null);

  const { rows, total, max, best } = useMemo(() => {
    const repliedIds = new Set(replies.filter((r) => !r.auto).map((r) => r.contactId));
    const rows = SECTOR_KEYS.map((k) => {
      const cs = contacts.filter((c) => c.sector === k);
      const sent = cs.filter((c) => ['sent', 'replied'].includes(c.status) || repliedIds.has(c.id)).length;
      const replied = cs.filter((c) => c.status === 'replied' || repliedIds.has(c.id)).length;
      return { k, contacts: cs.length, sent, replied, sentOnly: sent - replied, unsent: cs.length - sent };
    }).sort((a, b) => b.contacts - a.contacts || b.sent - a.sent);
    const total = rows.reduce((s, r) => ({ contacts: s.contacts + r.contacts, sent: s.sent + r.sent, replied: s.replied + r.replied }), { contacts: 0, sent: 0, replied: 0 });
    const max = Math.max(1, ...rows.map((r) => r.contacts));
    const withReplies = rows.filter((r) => r.replied > 0);
    const best = withReplies.length ? withReplies.reduce((a, b) => (pct(b.replied, b.sent) > pct(a.replied, a.sent) ? b : a)).k : null;
    return { rows, total, max, best };
  }, [contacts, replies]);

  if (!total.contacts) return <div className="sat-glass fn fn--empty">{t('fn.empty')}</div>;

  const showTip = (e, r) => {
    const box = e.currentTarget.closest('.fn').getBoundingClientRect();
    const src = e.clientX ? e : { clientX: e.currentTarget.getBoundingClientRect().right - 40, clientY: e.currentTarget.getBoundingClientRect().top };
    setTip({ r, x: src.clientX - box.left, y: src.clientY - box.top });
  };

  return (
    <div className="sat-glass fn">
      <FlowHero total={total} />

      <div className="fn-bar">
        <ul className="fn-legend" aria-label={t('fn.legend')}>
          <li><i className="fn-sw fn-sw--3" />{t('fn.replied')}</li>
          <li><i className="fn-sw fn-sw--2" />{t('fn.sentOnly')}</li>
          <li><i className="fn-sw fn-sw--1" />{t('fn.unsent')}</li>
        </ul>
        <div className="fn-toggle" role="group" aria-label={t('fn.view')}>
          {['chart', 'table'].map((v) => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{t('fn.' + v)}</button>)}
        </div>
      </div>

      {view === 'chart' ? (
        <>
        <div className="fn-head" aria-hidden="true"><span /><span /><span className="fn-figs"><span>{t('fn.contacts')}</span><span>{t('fn.rateShort')}</span></span></div>
        <ol className="fn-rows" onPointerLeave={() => setTip(null)}>
          {rows.map((r, i) => (
            <li key={r.k} className="fn-row" style={{ '--i': i }} tabIndex={0}
              aria-label={`${t('sectors.' + r.k)}: ${r.contacts} ${t('fn.contacts')}, ${r.sent} ${t('fn.sent')}, ${r.replied} ${t('fn.replied')}`}
              onPointerMove={(e) => showTip(e, r)} onFocus={(e) => showTip(e, r)} onBlur={() => setTip(null)}
              data-active={tip?.r.k === r.k || undefined}>
              <div className="fn-name">
                <b>{t('sectors.' + r.k)}</b>
                {best === r.k && <span className="fn-best">★ {t('fn.best')}</span>}
              </div>
              <div className="fn-track">
                <div className="fn-stack" style={{ width: `${(r.contacts / max) * 100}%` }}>
                  {r.replied > 0 && <span className="fn-seg fn-seg--3" style={{ flexGrow: r.replied }} />}
                  {r.sentOnly > 0 && <span className="fn-seg fn-seg--2" style={{ flexGrow: r.sentOnly }} />}
                  {r.unsent > 0 && <span className="fn-seg fn-seg--1" style={{ flexGrow: r.unsent }} />}
                </div>
              </div>
              <div className="fn-figs">
                <span className="fn-total">{r.contacts}</span>
                <span className="fn-rate" title={t('fn.rate')}>{r.sent ? `${pct(r.replied, r.sent)}%` : '—'}</span>
              </div>
            </li>
          ))}
        </ol>
        </>
      ) : (
        <table className="fn-table">
          <thead><tr><th>{t('sector')}</th><th>{t('fn.contacts')}</th><th>{t('fn.sent')}</th><th>{t('fn.replied')}</th><th>{t('fn.rate')}</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.k}><td>{t('sectors.' + r.k)}</td><td>{r.contacts}</td><td>{r.sent}</td><td>{r.replied}</td><td>{r.sent ? `${pct(r.replied, r.sent)}%` : '—'}</td></tr>
          ))}</tbody>
        </table>
      )}

      {view === 'chart' && (
        <div className="fn-axis" aria-hidden="true">
          <span>0</span><span>{Math.round(max / 2)}</span><span>{max}</span>
          <em>{t('fn.axis')}</em>
        </div>
      )}

      {tip && view === 'chart' && (
        <div className="fn-tip" style={{ left: tip.x, top: tip.y }} role="tooltip">
          <div className="fn-tip__title">{t('sectors.' + tip.r.k)}</div>
          <TipRow v={tip.r.contacts} l={t('fn.contacts')} />
          <TipRow v={tip.r.sent} l={t('fn.sent')} sub={`${pct(tip.r.sent, tip.r.contacts)}%`} c="2" />
          <TipRow v={tip.r.replied} l={t('fn.replied')} sub={tip.r.sent ? `${pct(tip.r.replied, tip.r.sent)}%` : '—'} c="3" />
          <TipRow v={tip.r.unsent} l={t('fn.unsent')} c="1" />
        </div>
      )}
    </div>
  );
}

function TipRow({ v, l, sub, c }) {
  return (
    <div className="fn-tip__row">
      {c ? <i className={'fn-key fn-sw--' + c} /> : <i className="fn-key fn-key--none" />}
      <b>{v}</b><span>{l}</span>{sub && <em>{sub}</em>}
    </div>
  );
}

// Flujo general: tres compuertas cuya altura es proporcional al valor, unidas por cintas.
function FlowHero({ total }) {
  const t = useT();
  const H = 150, minH = 4, W = 1000, gw = 14;
  const vals = [total.contacts, total.sent, total.replied];
  const hs = vals.map((v) => Math.max(minH, (v / total.contacts) * H));
  const xs = [0, (W - gw) / 2, W - gw];
  const cy = H / 2 + 10;
  const top = (i) => cy - hs[i] / 2, bot = (i) => cy + hs[i] / 2;
  const ribbon = (i) => {
    const x0 = xs[i] + gw + 2, x1 = xs[i + 1] - 2, mx = (x0 + x1) / 2;
    return `M${x0},${top(i)} C${mx},${top(i)} ${mx},${top(i + 1)} ${x1},${top(i + 1)} L${x1},${bot(i + 1)} C${mx},${bot(i + 1)} ${mx},${bot(i)} ${x0},${bot(i)} Z`;
  };
  const stages = [
    { v: total.contacts, l: t('fn.contacts') },
    { v: total.sent, l: t('fn.sent'), p: pct(total.sent, total.contacts), of: t('fn.ofContactsT') },
    { v: total.replied, l: t('fn.replied'), p: pct(total.replied, total.sent), of: t('fn.ofSentT') },
  ];
  return (
    <div className="fn-hero">
      <svg className="fn-flow" viewBox={`0 0 ${W} ${H + 20}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="fnr0" x1="0" x2="1"><stop offset="0" className="fn-st1" /><stop offset="1" className="fn-st2" /></linearGradient>
          <linearGradient id="fnr1" x1="0" x2="1"><stop offset="0" className="fn-st2" /><stop offset="1" className="fn-st3" /></linearGradient>
        </defs>
        <path className="fn-ribbon" d={ribbon(0)} fill="url(#fnr0)" />
        <path className="fn-ribbon" d={ribbon(1)} fill="url(#fnr1)" />
        {xs.map((x, i) => <rect key={i} className={`fn-gate fn-gate--${i + 1}`} x={x} y={top(i)} width={gw} height={hs[i]} rx="3" />)}
      </svg>
      <div className="fn-stages">
        {stages.map((s, i) => (
          <div key={i} className={`fn-stage fn-stage--${i + 1}`}>
            <span className="fn-stage__v">{s.v}</span>
            <span className="fn-stage__l"><i className={`fn-sw fn-sw--${i + 1}`} />{s.l}</span>
            {s.of && <span className="fn-conv"><b>{s.p}%</b><span className="fn-conv__t"> {s.of}</span></span>}
          </div>
        ))}
      </div>
    </div>
  );
}
