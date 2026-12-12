import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Remake angle: the original entry remembered the soil pulling away
// from the pot. This one remembers a ritual instead — the owner used
// to turn one particular leaf toward the sun every morning. The plant
// has since dropped that leaf, quietly, and only mentions it now that
// the owner has finally come back with the watering can. The surface
// stays courteous ("please don't fuss over me"); the sting is in the
// timing: it happened weeks ago, and nobody was there to notice.
const note =
  "Please don't fuss over me now — I dropped the leaf you used to turn toward the sun, quietly, weeks ago.";

// Finisher review: keep the line exactly as authored; the gate wants
// one non-blank line of at most 200 characters, and this note is 103.
function checkNote(text: string): void {
  if (text !== text.trim()) {
    throw new Error("the note must not carry surrounding whitespace");
  }
  if (text.trim().length === 0) {
    throw new Error("the note must not be blank");
  }
  if (text.length > 200) {
    throw new Error("the note must fit in 200 characters");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("the note must be a single line");
  }
}

checkNote(note);

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });

const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, note + "\n", "utf8");
