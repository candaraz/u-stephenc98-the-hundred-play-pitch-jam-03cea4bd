import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FOGHORN — a four-line game pitch for The Hundred-Play Pitch Jam.
// Line 1: Name. Line 2: Hook (one sentence). Line 3: Core loop (first 30 seconds).
// Line 4: Why replay (what changes between runs and what pulls you back).
const ENTRY_TEXT = `FOGHORN
Every fog carries a sound that has never reached shore before, and only your horn can answer it.
In 30 seconds you listen to the fog, choose the horn blast that matches its shape, and guide one ship home before the mist closes.
Each night the fog brings a new sound — a drowned bell, a whale's last note, a choir from a ship that sank in 1912 — and your logbook needs all one hundred before the sea goes quiet.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
