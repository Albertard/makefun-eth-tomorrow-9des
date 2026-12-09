// ETH Tomorrow: Sharpest Price Call Wins
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Entry: two sentences, at most 240 characters — a committed long call on
// ETH for tomorrow (10 Dec 2026): direction, one checkable catalyst (the
// Fed's rate decision today, 9 Dec), and one exact invalidation price.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Long ETH into tomorrow: the Fed's rate decision today ends the quantum-scare selloff that drove ETH to $1,243, and the oversold bounce toward $1,500 continues. Wrong if ETH trades below $1,400.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function gate(text: string): void {
  const chars = [...text];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The entry must be 1 or 2 sentences: count sentence-ending marks,
  // ignoring the price figures ($1,243, $1,500, $1,400 carry no
  // sentence-ending marks, but strip them first so a decimal in a
  // price could never count as a sentence end).
  const withoutPrices = text.replace(/\$[\d,]+(?:\.\d+)?/g, "");
  const sentenceEnds = (withoutPrices.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds < 1 || sentenceEnds > 2) {
    throw new Error(`entry must be 1-2 sentences, got ${sentenceEnds} sentence-ending marks`);
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips: the file on disk must be exactly ENTRY.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
