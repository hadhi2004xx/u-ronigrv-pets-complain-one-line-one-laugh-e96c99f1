import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single line in a cat or dog voice complaining about its human, 1 to 140 characters, no newline. A cat complaining in its own voice about a small, specific grievance: the human stares at the phone instead of the cat. Fresh angle, no walks, dinner or vacuum.
const line = "I knocked your phone off the table because you keep looking at it instead of worshipping me, and frankly the floor agreed with me.";

// Gate self-check: only UTF-8 text of 1 to 140 characters on one line,
// never blank, is judged. Fail loudly here rather than ship a line the
// gate would refuse.
if (line.length < 1 || line.length > 140 || line.includes("\n") || !line.trim()) {
  throw new Error(`line out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
