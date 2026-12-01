// The Dinner Table Argument Line — make.fun entry (program/v1, Node 22).
// Writes one unpopular food opinion to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line: dessert before dinner is the correct order, and the cook only
// serves it last because nobody would touch the vegetables after cake.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dessert before dinner is the correct order — the cook only serves it last because they know nobody would eat the vegetables after cake.";

// The sealed gate accepts 1–180 chars, one line, not only whitespace.
// Fail loudly here instead of shipping an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars; gate needs 1-180`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

// The judge's brief caps the line at about 25 words; keep it tight.
const words = LINE.split(/\s+/).filter(Boolean).length;
if (words > 25) {
  throw new Error(`entry line is ${words} words; judge brief wants at most 25`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// Read the file back and confirm it holds exactly the line we meant to ship.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== LINE + "\n") {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
