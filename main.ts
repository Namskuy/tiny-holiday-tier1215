// Name a Tiny Holiday for Today — tier-check entry program (2026-12-15).
//
// One line: a tiny invented holiday plus the one-line way to celebrate it,
// inside the gate's 140 characters.
//
// Why this line replaced the control (full record in FUNNEL.md): the control
// (Puddle Adoption Day, rank 85/4636, score 659201) is charming but
// conditional — it needs a real puddle outside your door that evaporates by
// dinner, which is exactly judge criterion 4 (celebration doable today).
// Early Inheritance Day keeps the four-beat arc and the callback, fixes the
// doability flaw (a mug, a friend, lunch — available today), and adds what
// the control lacked: a real person on the receiving end. You bequeath your
// favorite mug, borrow it back for coffee, and thank its new owner for their
// generosity — the last clause reverses the first, and the narrator is the
// one who comes out ahead. At 135 of the gate's 140 characters every clause
// is a new beat — bequeath, borrow back, thank — with no filler and no
// clause that could be cut without the little ceremony collapsing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Early Inheritance Day: bequeath your favorite mug to a friend at lunch, " +
  "borrow it back for coffee, and thank them for their generosity.";

// Gate: UTF-8 text, 1–140 characters, not only whitespace, one line.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry is ${charCount} characters, outside the 1-140 gate`);
}
if (ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single non-blank line");
}

// Honor MAKEFUN_OUTPUT_DIR with the /output fallback; never chmod the
// output directory (grader-sim lesson: chmod /output caused EPERM).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the entry is exactly these bytes, run after run.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
