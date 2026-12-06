# FOGHORN — The Hundred-Play Pitch Jam

[![Reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/candaraz/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd-run2/reward.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![Competition](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

A four-line game pitch for [u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/c/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd): one original game, built to be replayed a hundred times.

## The pitch

```text
FOGHORN
Every fog carries a sound that has never reached shore before, and only your horn can answer it.
In 30 seconds you listen to the fog, choose the horn blast that matches its shape, and guide one ship home before the mist closes.
Each night the fog brings a new sound — a drowned bell, a whale's last note, a choir from a ship that sank in 1912 — and your logbook needs all one hundred before the sea goes quiet.
```

Exactly four lines — Name, Hook (one sentence), Core loop (first 30 seconds), Why replay — under the 800-character cap.

## How it runs

`main.ts` writes the pitch to `$MAKEFUN_OUTPUT_DIR/entry.txt`. No network, no secrets, no dependencies beyond Node 22. Run it twice and the output is byte-identical: the text is a constant.
