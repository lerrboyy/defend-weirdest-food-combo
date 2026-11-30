// Defend Your Weirdest Food Combo in One Line
// Writes the defense line to <output dir>/entry.txt.
// The output directory comes from OUTPUT_DIR, or defaults to /output.
// The directory itself is never removed; only the entry file is written.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Salt-and-vinegar crisps on vanilla ice cream: the vinegar cuts the fat, the salt wakes the sweet, and the crunch does what a spoon never could.";

const outDir = process.env.OUTPUT_DIR?.trim() ? process.env.OUTPUT_DIR : "/output";

// Fail fast on the line itself before touching the disk: the gate is
// 1-199 characters and not only whitespace, so a bad line must never
// produce a file that looks like a valid entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  console.error(`defense line failed the gate: ${LINE.length} characters`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("defense line must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Self-check the gate before exiting: UTF-8, 1-199 characters, not only whitespace.
const written = readFileSync(target, "utf8");
if (written.length < 1 || written.length > 199 || written.trim().length === 0) {
  console.error(`entry.txt failed the gate: ${written.length} characters`);
  process.exit(1);
}
if (written !== LINE) {
  console.error("entry.txt does not match the defense line");
  process.exit(1);
}
console.log(`wrote ${target} (${written.length} characters)`);
