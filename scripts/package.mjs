// Empaqueta la app para compartirla: release/Jobberson.zip
// Copia SOLO lo que está en INCLUDE (scripts/release-files.mjs). Nunca .env, profile/, data/, node_modules ni compilados.
// Además guarda release/release-manifest.json con la huella de cada archivo, que usa check-release.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, OUT_DIR, ZIP, MANIFEST, INCLUDE, SKIP, sourceHashes } from './release-files.mjs';

const STAGE = path.join(OUT_DIR, 'Jobberson');

// Contenido personal que jamás debe salir (se comprueba al final).
const FORBIDDEN = [/^\.env$/, /^profile[\\/]/, /^data[\\/].+/, /node_modules/, /\.pdf$/i, /access\.json$/];

fs.rmSync(STAGE, { recursive: true, force: true });
fs.rmSync(ZIP, { force: true });
fs.mkdirSync(STAGE, { recursive: true });

const copy = (src, dst) => {
  if (SKIP.has(path.basename(src))) return;
  if (fs.statSync(src).isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const f of fs.readdirSync(src)) copy(path.join(src, f), path.join(dst, f));
  } else fs.copyFileSync(src, dst);
};
for (const item of INCLUDE) {
  const src = path.join(ROOT, item);
  if (fs.existsSync(src)) copy(src, path.join(STAGE, item));
  else console.warn('  (no existe, se omite):', item);
}
// Carpeta data vacía, para que la app tenga dónde guardar.
fs.mkdirSync(path.join(STAGE, 'data'), { recursive: true });
fs.writeFileSync(path.join(STAGE, 'data', 'LEEME.txt'), 'Aquí se guardan tus contactos, correos, respuestas y tu PIN de acceso móvil. Es personal: no lo compartas.\n');

// Verificación de seguridad.
const all = [];
const walk = (d) => fs.readdirSync(d).forEach((f) => {
  const p = path.join(d, f);
  fs.statSync(p).isDirectory() ? walk(p) : all.push(path.relative(STAGE, p));
});
walk(STAGE);
const leaked = all.filter((f) => f !== path.join('data', 'LEEME.txt') && FORBIDDEN.some((re) => re.test(f)));
if (leaked.length) {
  console.error('ABORTADO: se colaría contenido personal:', leaked);
  process.exit(1);
}

// Zip (Windows 10+ y macOS traen bsdtar, que escribe zip; en Linux se usa zip).
if (process.platform === 'win32') execFileSync('C:\\Windows\\System32\\tar.exe', ['-a', '-c', '-f', ZIP, '-C', OUT_DIR, 'Jobberson']);
else if (process.platform === 'darwin') execFileSync('tar', ['-a', '-c', '-f', ZIP, '-C', OUT_DIR, 'Jobberson']);
else execFileSync('zip', ['-r', '-q', ZIP, 'Jobberson'], { cwd: OUT_DIR });

fs.writeFileSync(MANIFEST, JSON.stringify({ builtAt: new Date().toISOString(), files: sourceHashes() }, null, 2));

console.log(`Listo: ${ZIP}`);
console.log(`${all.length} archivos. Sin .env, profile/, data/, PDFs ni PIN.`);
