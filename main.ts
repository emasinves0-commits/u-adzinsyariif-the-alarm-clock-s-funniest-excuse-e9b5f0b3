// The Alarm Clock's Funniest Excuse — make.fun entry.
// One line, spoken by the clock, at most 100 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

// The excuse: a clock that keeps receipts. Four snoozes, one witness.
const SNOOZES = ["6:03", "6:12", "6:21", "6:30"];
const EXCUSE =
  `You silenced me at ${SNOOZES.join(", ")}. ` +
  "I have the log. You have the amnesia.";

function outDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  return join(HERE, "output");
}

function main(): void {
  if (EXCUSE.length < 1 || EXCUSE.length > 100) {
    throw new Error(`excuse length ${EXCUSE.length} outside 1..100`);
  }
  if (EXCUSE.includes("\n")) {
    throw new Error("excuse must stay a single line");
  }
  const dir = outDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), EXCUSE, "utf8");
}

main();
