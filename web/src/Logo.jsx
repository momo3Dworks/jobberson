import React, { useId } from 'react';

// Trazado de web/public/JobbersonLogo.svg (viewBox 0 0 249.296 249.296), en línea para poder animarlo.
export const LOGO_PATH = 'M110.367 120.554 L63.167 32.354 L96.367 32.354 L144.179 120.554 Z M155.329 168.354 L155.329 32.354 L186.129 32.354 L186.129 165.754 C186.129 178.021 184.195 187.954 180.329 195.554 C176.462 203.154 171.129 208.688 164.329 212.154 C157.529 215.621 147.447 216.941 138.381 216.941 C128.604 216.941 121.648 214.798 118.763 214.094 C104.399 210.586 65.434 194.732 63.167 194.199 L63.167 170.248 C65.301 170.781 119.187 190.354 129.329 192.154 C131.724 192.58 134.262 192.754 136.929 192.754 C141.062 192.754 144.495 191.954 147.229 190.354 C149.962 188.754 151.995 186.121 153.329 182.454 C154.662 178.788 155.329 174.088 155.329 168.354 Z';

// Marca de Jobberson con el degradado original (blanco → verde pálido).
export default function Logo({ size = 32, className = '', title = 'Jobberson', draw = false }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={'mj-logo ' + className} width={size} height={size} viewBox="40 20 170 210" role="img" aria-label={title}>
      <defs>
        <linearGradient id={`jg-${id}`} x1="161.118" y1="34.716" x2="155.329" y2="232.453" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.996" stopColor="#dff5b6" />
          <stop offset="1" stopColor="#bdffb5" />
        </linearGradient>
      </defs>
      {draw && <path className="mj-logo__stroke" d={LOGO_PATH} pathLength="1" fill="none" stroke={`url(#jg-${id})`} />}
      <path className="mj-logo__fill" d={LOGO_PATH} fill={`url(#jg-${id})`} />
    </svg>
  );
}
