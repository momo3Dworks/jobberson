// Lista única de lo que forma parte del release (la usan package.mjs y check-release.mjs).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUT_DIR = path.join(ROOT, 'release');
export const ZIP = path.join(OUT_DIR, 'Jobberson.zip');
export const MANIFEST = path.join(OUT_DIR, 'release-manifest.json');

export const INCLUDE = [
  'package.json', 'package-lock.json', 'satori-ui.css', 'README.md', 'README.es.md', '.env.example', 'INICIAR.bat',
  'server', 'web', 'profile.example', 'docs', 'scripts',
];
export const SKIP = new Set(['node_modules', 'dist', '.env', 'db.json']);

// Archivos fuente que entran al paquete: { 'web/src/App.jsx': '<sha256>', ... }
export function sourceHashes() {
  const out = {};
  const walk = (abs, rel) => {
    if (SKIP.has(path.basename(abs)) || !fs.existsSync(abs)) return;
    if (fs.statSync(abs).isDirectory()) {
      for (const f of fs.readdirSync(abs)) walk(path.join(abs, f), rel ? `${rel}/${f}` : f);
    } else {
      out[rel] = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
    }
  };
  for (const item of INCLUDE) walk(path.join(ROOT, item), item);
  return out;
}
