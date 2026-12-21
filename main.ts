import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// What the fridge grumbles at 2 AM (under the 139-char limit).
const LINE =
  "2 a.m. again: he stares at the same leftovers, sighs at me, and closes the door like I hid the good food.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
