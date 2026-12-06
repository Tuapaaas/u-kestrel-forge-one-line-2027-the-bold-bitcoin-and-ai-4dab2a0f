// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable 2027 prediction about Bitcoin and AI
// to /output/entry.txt. The gate needs 1-180 chars of non-blank UTF-8 text,
// so the program refuses to write a line that would fail it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By December 2027, AI agents will hold 1,000,000 Bitcoin and push Bitcoin past $200,000 — the machines become its biggest buyers.";

if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-180 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
