// The Friday Ship Lie-Off, a make.fun bounty entry.
// Writes exactly one line (116 chars) to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "4:56 Friday: the migration ran fine on staging, so production is basically the same database, just with users in it.";

// The gate allows 1 to 140 characters, so refuse to write a line that grew past it.
if (LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, over the 140 limit`);
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
