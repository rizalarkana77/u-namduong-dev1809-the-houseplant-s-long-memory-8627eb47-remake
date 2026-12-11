import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Remake: a different memory — not the soil, but the leaf the owner
// used to turn toward the sun. Polite opening, quiet accusation.
const note =
  "Please don't fuss over me now — I dropped the leaf you used to turn toward the sun, quietly, weeks ago.";

if (note.length < 1 || note.length > 200 || note.includes("\n")) {
  throw new Error("note must be one line of 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note + "\n", "utf8");
