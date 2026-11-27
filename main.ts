// NusaFigures — the hand-in program for the make.fun national statistics
// bounty (Node 22, standard library only).
//
// The entry is the static site in app/ plus the screenshots in screenshots/.
// This program copies both into the output directory and writes
// dossier.json with the kit's own library, so the judge reads exactly the
// site the screenshots show. Nothing here fetches anything: the site works
// offline, and so does this program.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for
// /output, e.g.:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer
// rebuilds the dossier with its own copy and compares byte for byte.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The site: plain static files, index.html at the root of app/.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });

// The screenshots: 3 or 4 real renders of the site running, the first by
// name the cover. At most 4 files, each at most 256 KiB — the caps below
// are the scorer's own, so a build that passes here passes there.
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log(`NusaFigures handed in to ${out}`);
