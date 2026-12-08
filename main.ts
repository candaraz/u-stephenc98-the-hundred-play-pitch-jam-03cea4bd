// THE LANTERN POST — v3 pitch for The Hundred-Play Pitch Jam.
// Writes exactly four lines (Name / Hook / Core loop / Why replay) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const lines = [
  "THE LANTERN POST",
  "You are the last postman of a floating city, delivering letters by paper lantern \u2014 one gust and your mail, and your reputation, is gone.",
  "In 30 seconds you snatch a letter, read its balcony address, catch the rising wind, and drop the lantern on the right roof before it burns out.",
  "Every dawn reseeds the wind map and the city council posts one new delivery law, a rival courier AI steals your best routes, and unanswered letters chain into a mystery that only unfolds across runs.",
];

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, lines.join("\n") + "\n", "utf8");
