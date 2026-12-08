import { mkdirSync, writeFileSync } from "node:fs";

// LAST CALL AT THE COMET BAR — a four-line game pitch.
// Line 1: name. Line 2: hook. Line 3: core loop (first 30 seconds).
// Line 4: why replay — three independent systems that change every run.
const pitch = [
  "LAST CALL AT THE COMET BAR",
  "You tend bar for aliens who pay in memories, and one wrong pour erases a regular for good.",
  "In 30 seconds you read a three-eyed regular's mood, shake its glowing drink, and slide it down the bar before the comet passes.",
  "Every night deals a new seeded menu, each alien's taste shifts after every order, and one ingredient is banned until dawn, so the regular who loved you yesterday may hate your best drink tonight.",
];

const text = pitch.join("\n") + "\n";

// The grader reads /output/entry.txt; honour MAKEFUN_OUTPUT_DIR when set
// so local runs can point the output elsewhere without touching the code.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });

// Gate check, same caps as the competition: exactly 4 lines,
// at most 120 words and 800 characters. Fail loudly, never ship a bad entry.
if (pitch.length !== 4) throw new Error(`expected 4 lines, got ${pitch.length}`);
const words = text.trim().split(/\s+/).length;
if (words > 120) throw new Error(`too many words: ${words}`);
if (text.length > 800) throw new Error(`too many characters: ${text.length}`);

writeFileSync(outFile, text, "utf8");
