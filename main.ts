// late-again-excuse-line
//
// One excuse for arriving late, written to <output>/entry.txt.
// The line: the boss told me to take my time on Friday, so I took
// 43 minutes of it this morning. First beat sets up the boss's own
// words; second beat spends them literally, and the punch lands on
// the person being apologised to. A concrete number (43 minutes),
// one sentence, and something a real person could actually say
// walking in late — no traffic, no alarm, no bus.
//
// The program's only job is to write that line and nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "You told me to take my time on Friday, so I took 43 minutes of it this morning.";

// The gate wants 1-140 characters of UTF-8 text, a single line.
// This line is 79 characters: short enough to land before the
// listener's patience runs out, long enough to carry the setup
// (Friday's "take your time") and the twist (43 minutes of it).
const length = [...EXCUSE].length;
if (length < 1 || length > 140) {
  throw new Error(`entry is ${length} characters; the gate wants 1-140`);
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (EXCUSE.trim() !== EXCUSE) {
  throw new Error("entry must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, EXCUSE, "utf8");

// Read it back: what lands on disk must be exactly the line, no
// trailing newline, no encoding surprise.
if (readFileSync(outFile, "utf8") !== EXCUSE) {
  throw new Error("entry.txt does not match the line");
}
