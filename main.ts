// Monday, Reviewed in One Line
// Entry for make.fun competition u-zeroxfive-monday-reviewed-in-one-line-e55de3c1
//
// Writes a single one-line review of Monday to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Fully deterministic: no network, no randomness, no clock, no input
// beyond the output directory. Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: one line, a concrete Monday (the "quick sync" that was
// not quick, the inbox at triple digits, the coffee machine quitting
// first), framed as a one-star review. 146 characters, under the
// competition's 200-character gate.
const ENTRY =
  "Monday: a 'quick sync' that lasted 45 minutes, an inbox at 200 unread, and a coffee machine that gave up before I did. One star, would not relive.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
