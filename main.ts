import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

const excuse =
  "Five snoozes in, I assumed you were dead, called the funeral home at 7:02. You're booked Thursday.";

const entryFile = "entry.txt";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, entryFile), excuse, "utf8");
