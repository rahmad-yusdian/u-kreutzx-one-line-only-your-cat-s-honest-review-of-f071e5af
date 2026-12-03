import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One Line Only: Your Cat's Honest Review of You entry.
// A single original one-line cat review, written to /output/entry.txt,
// byte-identical on every run. The line is framed as a star review:
// the warm laptop earns the praise, then the 3 a.m. door lock (and the
// zoomies needing a "permit") takes it all back — the cat judging its
// human, not the other way round.
const REVIEW =
  "Five stars for the warm laptop; minus four because he locks the door at 3 a.m. like my zoomies need a permit.";

// The gate requires 1-120 characters of non-whitespace UTF-8 text.
// Fail loudly instead of ever writing an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 120 || REVIEW.trim().length === 0) {
  throw new Error(`Entry is ${REVIEW.length} characters; gate requires 1-120.`);
}
if (REVIEW.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, REVIEW, "utf8");
