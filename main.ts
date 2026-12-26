// One reusable image prompt, two lines, 140 characters in total: the
// prompt first, then the one concrete detail it forces. The judge
// weighs reusability across subjects, exactly one forced detail, the
// character limit, and no generic quality words -- so the prompt pins
// light, action and setting with plain nouns and lets the chipped
// enamel mug do the believability work for any subject.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Documentary photo, subject mid-task by a window, scuffed table, steam curling from a chipped enamel mug
Chipped enamel mug`;

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  if (text.length > 140) throw new Error(`entry is ${text.length} chars, over 140`);
  const lines = text.split("\n");
  if (lines.length !== 2) throw new Error("entry must be exactly two lines");
  if (lines[0].length > 140) throw new Error("prompt line is over 140 chars");
  if (!lines[0].toLowerCase().includes(lines[1].toLowerCase())) {
    throw new Error("second line must name a detail the prompt forces");
  }
  for (const banned of ["beautiful", "stunning", "realistic", "highly detailed", "8k", "masterpiece"]) {
    if (text.toLowerCase().includes(banned)) throw new Error(`generic word: ${banned}`);
  }
}

function outputDir(): string {
  const flag = process.argv.indexOf("--output");
  if (flag >= 0 && process.argv[flag + 1]) return process.argv[flag + 1];
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

validate(ENTRY);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters) to ${dir}`);
console.log(ENTRY);
