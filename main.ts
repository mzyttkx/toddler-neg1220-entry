import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Joke construction: a toddler borrowing boardroom language for a deal
// where every term favors her — extra story, broccoli amnesty, your
// bed — sealed with the only enforcement mechanism she owns: crying.
const line =
  "Okay, one more story, no broccoli tomorrow, and I sleep in your bed — that's my final offer, take it or I cry.";
if (line.length > 120) throw new Error(`line too long: ${line.length}`);

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
