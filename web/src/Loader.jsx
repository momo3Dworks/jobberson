import React, { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import { useT } from './i18n.js';

// Pantalla de carga con el logo de Jobberson:
// 1) se dibuja el contorno, 2) se rellena con su degradado, 3) aparece el nombre y una barra de progreso.
// Se mantiene al menos MIN_MS para que la animación no parpadee, y sale con un fundido.
const MIN_MS = 1600;
const EXIT_MS = 700;

export default function Loader({ ready }) {
  const t = useT();
  const [minDone, setMinDone] = useState(false);
  const [gone, setGone] = useState(false);
  const [slow, setSlow] = useState(false);
  const leaving = ready && minDone;

  useEffect(() => { const a = setTimeout(() => setMinDone(true), MIN_MS); const b = setTimeout(() => setSlow(true), 5000); return () => { clearTimeout(a); clearTimeout(b); }; }, []);
  useEffect(() => { if (leaving) { const id = setTimeout(() => setGone(true), EXIT_MS); return () => clearTimeout(id); } }, [leaving]);
  if (gone) return null;

  return (
    <div className="mj-loader" data-leaving={leaving} role="status" aria-live="polite" aria-label={t('connecting')}>
      <div className="mj-loader__aura" aria-hidden="true" />
      <div className="mj-loader__center">
        <div className="mj-loader__mark">
          <span className="mj-loader__ring" aria-hidden="true" />
          <Logo size={112} draw />
        </div>
        <p className="mj-loader__name">JOBBERSON</p>
        <p className="mj-loader__tag">{t('brandSub')}</p>
        <div className="mj-loader__bar" aria-hidden="true"><i /></div>
        {slow && !ready && <p className="mj-loader__hint">{t('connecting')} {t('connectingHint')}</p>}
      </div>
    </div>
  );
}
