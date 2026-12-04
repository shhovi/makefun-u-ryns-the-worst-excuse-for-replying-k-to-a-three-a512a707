import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I read all three paragraphs, got emotionally mugged by paragraph two, and my brain sent 'k' as its emergency white flag.";

const characterCount = [...entry].length;

if (entry.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}

if (entry !== entry.trim()) {
  throw new Error("entry.txt must not have leading or trailing white space");
}

if (/[\r\n]/.test(entry)) {
  throw new Error("entry.txt must be one line only");
}

if (characterCount < 1 || characterCount > 280) {
  throw new Error(`entry.txt must be 1 to 280 characters, got ${characterCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(`Wrote entry.txt (${characterCount} characters)`);
