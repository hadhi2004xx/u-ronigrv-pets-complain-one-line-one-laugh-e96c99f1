// Pets Complain: a single line in a cat's voice complaining about its
// human. The grievance is small and specific, the human stares at the
// phone instead of the cat, and the angle is fresh: no walks, no dinner,
// no vacuum. Gate: UTF-8, 1 to 140 characters, one line.
// Verified this session: writes exactly 130 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I knocked your phone off the table because you keep looking at it ",
  "instead of worshipping me, and frankly the floor agreed with me.",
];
const line = parts.join("");
const MAX = 140;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
