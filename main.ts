// The Dinner Table Argument Line — make.fun bounty entry.
// Writes one sharp, funny sentence: an unpopular food opinion that can
// start an argument at any dinner table. Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one line, 25 words, 133 characters.
// Salting before tasting is the classic dinner-table flashpoint: everyone
// has watched someone do it, and every cook at the table takes it personally.
const LINE =
  "Salting your food before tasting it is a confession that you trust neither the cook, the recipe, nor your own tongue — in that order.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate self-check, mirroring RULES.txt line 15: UTF-8 text of 1 to 180
// characters, a single line, not only white space. Fail loudly instead of
// submitting an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(
    `entry violates the gate: ${LINE.length} characters, expected 1-180, one line`,
  );
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
