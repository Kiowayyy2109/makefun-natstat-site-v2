// Nusantara dalam Angka — Indonesia in Figures (natstat v2)
// =========================================================
// A national statistics site for Indonesia, built as plain static files under app/ (ES modules, CSS,
// no build step, no network requests) and handed in by this program: it copies app/ and screenshots/
// to the output directory and writes dossier.json with the vendored make.fun library.
// vendor/makefun-frontend.ts is copied from the kit unchanged — the scorer requires dossier.json to be
// byte for byte what its own copy of that library writes, so it is never edited here.
//
// Run locally:  node serve.ts            (then open http://localhost:8080)
// Hand it in:   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Pre-flight guard (v2): refuse to hand in a hollow entry. The site must have its entry page and at
// least one screenshot on disk before anything is copied — a missing file here would otherwise surface
// only as a silent, empty dossier at grading time. This check reads metadata only and never touches
// what buildDossier writes.
import { readdirSync, statSync } from 'node:fs';
const appIndex = join(here, 'app', 'index.html');
if (!existsSync(appIndex) || statSync(appIndex).size === 0) {
  throw new Error('natstat v2: app/index.html is missing or empty — the site is not built yet');
}
const shotDir = join(here, 'screenshots');
const shots = existsSync(shotDir) ? readdirSync(shotDir).filter((f) => /\.(png|jpe?g)$/i.test(f)) : [];
if (shots.length === 0) throw new Error('natstat v2: no screenshots found — capture the site before handing in');

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files and directories in app/ or
// 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
