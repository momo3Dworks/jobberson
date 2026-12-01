// Comprueba que release/Jobberson.zip contiene la versión actual de la app.
//   npm run release:check        → lista lo que cambió y termina con código 1 si está desactualizado.
//   node scripts/check-release.mjs --hook  → modo hook "Stop" de Claude Code: si está desactualizado,
//      bloquea el cierre del turno con un motivo, para que Claude regenere el release (npm run package).
import fs from 'node:fs';
import { ZIP, MANIFEST, sourceHashes } from './release-files.mjs';

const hook = process.argv.includes('--hook');

function diff() {
  if (!fs.existsSync(ZIP) || !fs.existsSync(MANIFEST)) return { missing: true, changed: [] };
  const old = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')).files || {};
  const now = sourceHashes();
  const changed = [
    ...Object.keys(now).filter((f) => old[f] !== now[f]).map((f) => (old[f] ? `modificado: ${f}` : `nuevo: ${f}`)),
    ...Object.keys(old).filter((f) => !(f in now)).map((f) => `eliminado: ${f}`),
  ];
  return { missing: false, changed };
}

const { missing, changed } = diff();
const stale = missing || changed.length > 0;

if (!hook) {
  if (!stale) { console.log('✔ release/Jobberson.zip está al día.'); process.exit(0); }
  console.log(missing ? '✖ No existe el release. Ejecuta: npm run package'
    : `✖ El release está desactualizado (${changed.length} cambios):\n  ${changed.join('\n  ')}\nEjecuta: npm run package`);
  process.exit(1);
}

// Modo hook: lee la entrada del evento Stop para no bloquear en bucle.
let input = {};
try { input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); } catch { /* sin entrada */ }
if (!stale) process.exit(0);
const list = missing ? 'no existe el release' : changed.slice(0, 15).join('; ') + (changed.length > 15 ? `; … (+${changed.length - 15})` : '');
if (input.stop_hook_active) {
  // Ya se bloqueó una vez en este turno: solo avisa al usuario.
  console.log(JSON.stringify({ systemMessage: `⚠ Jobberson: el release sigue desactualizado (${list}). Ejecuta "npm run package" en platform/.` }));
} else {
  console.log(JSON.stringify({
    decision: 'block',
    reason: `Regla del proyecto: release/Jobberson.zip debe actualizarse con cada implementación. Cambios sin empaquetar: ${list}. ` +
      'Ejecuta "npm run package" en D:\\MarkJober\\platform, verifica que no incluya datos personales y menciónalo en el resumen al usuario.',
  }));
}
process.exit(0);
