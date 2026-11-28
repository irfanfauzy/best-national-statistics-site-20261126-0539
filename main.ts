// Entry point for the "Data Indonesia — Statistik Nasional" site.
//
// The site itself is plain static files in app/ (opened at app/index.html,
// no build step, nothing fetched over the network). This script is only the
// hand-in step: it stages a copy of app/ plus the screenshots/ captures into
// the output directory and writes dossier.json there, the summary the judge
// reads. The dossier is produced by the vendored make.fun library
// (vendor/makefun-frontend.ts), which must stay untouched — the scorer
// requires dossier.json to be byte for byte what its own copy writes.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader's container MAKEFUN_OUTPUT_DIR stands in for /output).
// Serve the site itself with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where this file lives, and where the hand-in goes.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const handInDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the other caps refuse an entry the scorer would refuse — more than 4
// screenshots or one over 256 KiB, more than 993 files and directories in app/
// or 16 MiB of app files (app/ counts beside /output's own 1000-entry cap,
// its screenshots/ and dossier.json).
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

/** Copy a directory tree when it exists; skip it silently when it does not. */
function stageTree(sourceDir: string, targetDir: string): void {
  if (!existsSync(sourceDir)) return;
  cpSync(sourceDir, targetDir, { recursive: true });
}

// Stage the site, then its screenshots.
mkdirSync(handInDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(handInDir, 'app'), { recursive: true });
mkdirSync(join(handInDir, 'screenshots'), { recursive: true });
stageTree(join(repoRoot, 'screenshots'), join(handInDir, 'screenshots'));

// Build and write the dossier.
const dossierPath = join(handInDir, 'dossier.json');
writeFileSync(dossierPath, buildDossier(handInDir, DOSSIER_CAPS));

// Confirm the hand-in is really on disk before reporting success: the
// dossier must exist and hold bytes, or the run has not handed anything in.
const dossierStat = statSync(dossierPath);
if (!dossierStat.isFile() || dossierStat.size === 0) {
  throw new Error(`dossier missing or empty after write: ${dossierPath}`);
}
console.log(`hand-in ready in ${handInDir} (dossier.json: ${dossierStat.size} bytes)`);
