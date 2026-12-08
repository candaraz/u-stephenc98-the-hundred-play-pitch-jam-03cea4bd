# THE LANTERN POST — The Hundred-Play Pitch Jam

[![competition](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/candaraz/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/candaraz/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) — one original game pitch in exactly four lines.

## The pitch

> THE LANTERN POST
> You are the last postman of a floating city, delivering letters by paper lantern — one gust and your mail, and your reputation, is gone.
> In 30 seconds you snatch a letter, read its balcony address, catch the rising wind, and drop the lantern on the right roof before it burns out.
> Every dawn reseeds the wind map and the city council posts one new delivery law, a rival courier AI steals your best routes, and unanswered letters chain into a mystery that only unfolds across runs.

## What main.ts does

`main.ts` writes the pitch above to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory if needed and writing UTF-8 text: exactly four lines joined by `\n`, plus a trailing newline.

## Verification

Run twice with Node and `MAKEFUN_OUTPUT_DIR` pointed at two temp dirs; both runs exit cleanly and produce byte-identical `entry.txt` files. See `runlog.md`.
