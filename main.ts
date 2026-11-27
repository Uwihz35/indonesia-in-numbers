// Indonesia in Numbers — hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML,
// CSS and ES modules with no build step and no network loads. This program
// hands it in exactly as the bounty requires: it copies app/ and
// screenshots/ into the output directory and writes dossier.json there
// with buildDossier from the kit's vendored library, left unchanged so
// the scorer's rebuild matches byte for byte.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps mirror the gate's own: dossier text cap, at most 4 screenshots of
// at most 256 KiB each, at most 993 app entries and 16 MiB of app files.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log('indonesia-in-numbers: copied app/ and screenshots/ and wrote dossier.json to', out);
