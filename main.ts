// Entry for make.fun's "One-Star Reviews of Planet Earth".
//
// The whole entry is one line, kept below as a constant: a
// one-star review of the planet -- stunning views, awful
// management, broken weather, grabby gravity, and a support line
// that has kept the reviewer on hold since birth. This program's
// only job is to write those exact bytes to /output/entry.txt, so
// every run -- the grader's included -- produces the identical
// file. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "★☆☆☆☆ — Stunning views, awful management: the weather's been broken for years, gravity grabs everything I drop, and support has had me on hold since birth.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 159 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 159) {
  console.error(`entry line is ${LINE.length} characters, outside 1..159`);
}
