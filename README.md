# ECHO HARVEST — The Hundred-Play Pitch Jam

[![competition](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/candaraz/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/candaraz/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for [The Hundred-Play Pitch Jam](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) — one original game pitch in exactly four lines.

## The pitch

> ECHO HARVEST
> Every harvest you plant is haunted by the ghost of your last run, and only you know what it planted.
> In 30 seconds you sow three seeds, water the row your ghost watered, and dodge the scarecrow it left behind.
> Each run's ghost remembers a different crop rotation, so the field is never the same twice, and beating your best yield by one crate pulls you back.

## What main.ts does

`main.ts` writes the pitch above to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory if needed and writing UTF-8 text: exactly four lines joined by `\n`, plus a trailing newline.

## Verification

Run twice with Node and `MAKEFUN_OUTPUT_DIR` pointed at two temp dirs; both runs exit cleanly and produce byte-identical `entry.txt` files. See `runlog.md`.
