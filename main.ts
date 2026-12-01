// Entry for make.fun's "One-Star Reviews of Planet Earth".
//
// The whole entry is one line, kept below as a constant: a
// one-star review of the planet written like a platform review --
// a 34-year resident, climate control broken since 2019, gravity
// dropping everything, and support ticket #0001, opened at birth,
// still under review. This program's
// only job is to write those exact bytes to /output/entry.txt, so
// every run -- the grader's included -- produces the identical
// file. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "★☆☆☆☆ 34-year resident. Climate control broken since 2019, gravity drops everything I own, and ticket #0001 — opened at birth — is still 'under review.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 159 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 159) {
  console.error(`entry line is ${LINE.length} characters, outside 1..159`);
}
