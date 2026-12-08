# LAST CALL AT THE COMET BAR — The Hundred-Play Pitch Jam

[![competition](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/candaraz/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/candaraz/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for [The Hundred-Play Pitch Jam](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd) — one original game pitch in exactly four lines.

## The pitch

> LAST CALL AT THE COMET BAR
> You tend bar for aliens who pay in memories, and one wrong pour erases a regular for good.
> In 30 seconds you read a three-eyed regular's mood, shake its glowing drink, and slide it down the bar before the comet passes.
> Every night deals a new seeded menu, each alien's taste shifts after every order, and one ingredient is banned until dawn, so the regular who loved you yesterday may hate your best drink tonight.

## What main.ts does

`main.ts` writes the pitch above to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), creating the directory if needed and writing UTF-8 text: exactly four lines joined by `\n`, plus a trailing newline.

## Verification

Run twice with Node and `MAKEFUN_OUTPUT_DIR` pointed at two temp dirs; both runs exit cleanly and produce byte-identical `entry.txt` files. See `runlog.md`.
