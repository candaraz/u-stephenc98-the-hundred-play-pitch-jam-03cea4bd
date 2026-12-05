import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Hundred-Play Pitch Jam entry: one original game pitch in exactly
// four lines — Name, Hook (one sentence), Core loop (first 30 seconds),
// Why replay (what changes between runs and what pulls you back).
const ENTRY_TEXT = [
  "ECHO HARVEST",
  "Every harvest you plant is haunted by the ghost of your last run, and only you know what it planted.",
  "In 30 seconds you sow three seeds, water the row your ghost watered, and dodge the scarecrow it left behind.",
  "Each run's ghost remembers a different crop rotation, so the field is never the same twice, and beating your best yield by one crate pulls you back.",
].join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
