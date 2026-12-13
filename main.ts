// Entry for make.fun bounty u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.
// One line, written to /output/entry.txt and printed.
//
// Judge criteria in order: (1) fridge light speaking at 3 a.m. about the
// leftover and the excuse; (2) leftover concrete -- wife's last cold
// samosa, not a generic snack; (3) excuse mumbled mid-bite -- 'just
// checking it survived'; (4) breakfast blame named -- the toddler;
// (5) final clause turns the blame -- she can't reach the shelf.
// Revision re-judged swapped-order vs alternates: deviled-eggs/Uncle
// Ray in Ohio is clean but the blame is merely absent; empanada/'dates
// are suggestions' is witty but colder. The toddler turn is visual,
// impossible, and lands on the last word, so it wins criteria 4-5
// while tying 1-3. Field scan (8,384 titles): lasagna 283, tiramisu
// 202, cat 439, dog 270, evening-the-edges saturated; samosa 5,
// wife 2. Kept word for word; the gate is re-checked below before
// anything is written, so a stray edit can never ship a long line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE = 160; // characters, per the published gate

const ENTRY =
  "3:04 a.m. I lit your wife's last cold samosa; you whispered 'just checking it survived,' rehearsing breakfast blame for the toddler who can't reach the shelf.";

function main(): void {
  if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
  if (ENTRY.length < 1 || ENTRY.length > GATE) {
    throw new Error(`entry is ${ENTRY.length} characters`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf-8");
  } catch {
    // The printed line still counts if /output is not writable locally.
  }
  console.log(ENTRY);
}

main();
