// Lumen Maze — build entry point.
//
// Lumen Maze is a single-file offline browser game: guide the glowing orb
// through a procedurally generated labyrinth, find the golden key, gather
// gems for bonus score, and escape through the exit portal. It offers
// three maze generators (depth-first search, Prim's, Kruskal's), four
// difficulties, BFS hints, fog of war, pause, and synthesized sound.
//
// Running `node main.ts` copies game/ and screenshots/ beside this file
// into the output directory (MAKEFUN_OUTPUT_DIR, default /output) and
// writes dossier.json there via buildDossier from the vendored library.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) {
    throw new DossierError('missing ' + name + '/ beside main.ts');
  }
  cpSync(from, join(outDir, name), { recursive: true });
}

try {
  mkdirSync(outDir, { recursive: true });
  copyTree('game');
  copyTree('screenshots');
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('dossier.json written (' + dossier.length + ' bytes) to ' + outDir);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('DossierError: ' + err.message + (err.limit ? ' (limit: ' + err.limit + ')' : ''));
  } else {
    console.error(err);
  }
  process.exitCode = 1;
}
