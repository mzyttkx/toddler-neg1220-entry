import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised take: boardroom toddler, three non-negotiable terms (extra
// story, broccoli abolished, your bed), and a signature line backed by
// the only enforcement mechanism she owns — crying at full volume.
const MAX_CHARS = 120;

const terms: readonly string[] = [
  "two stories",
  "no broccoli ever",
  "and I sleep in your bed",
];

function draftDeal(items: readonly string[]): string {
  const text = `Final offer: ${items.join(", ")} — sign here or I cry at full volume.`;
  if (text.length > MAX_CHARS) {
    throw new Error(`line too long: ${text.length} > ${MAX_CHARS}`);
  }
  return text;
}

function emit(text: string): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n");
  console.log(text);
}

emit(draftDeal(terms));
