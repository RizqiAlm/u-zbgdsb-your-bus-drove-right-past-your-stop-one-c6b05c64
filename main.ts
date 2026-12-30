// My Taillights — one-sentence excuse from a bus that caught its rider
// cheating with the 7:15 train three mornings this week.
// The entry is a single sentence in the bus's own jealous, victorious
// voice: a counted, dated incident up front, and the reversal saved
// for the very last words so the joke lands before the line ends.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const title = "My Taillights";

// The counted betrayal (three named mornings, one named train) does the
// setup; "my taillights" is the turn, so it sits in the final words.
const excuse =
  "You took the 7:15 train Monday, Tuesday and Thursday, so when you " +
  "waved at me today I gave you the view you've been giving me all " +
  "week: my taillights.";

// Gate guard: the rules require exactly one sentence of 1-280 UTF-8
// characters, so fail loudly here rather than ship a broken entry.
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`excuse is ${charCount} characters, outside 1-280`);
}
const sentenceEnders = excuse.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEnders.length !== 1 || !excuse.endsWith(".")) {
  throw new Error("excuse must be exactly one sentence ending in a period");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
