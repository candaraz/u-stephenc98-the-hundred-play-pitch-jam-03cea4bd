# Run log — The Hundred-Play Pitch Jam (run 2)

## Tournament selection

- 18 candidate pitches brainstormed across 5 angles (time/memory, farming,
  market/trade, household chores, sound/radio, language/theft, transit).
- Pairwise tournament in 5 groups with both orderings; group winners:
  ECHO HARVEST, STATIC BLOOM, INK THIEF, THE LAST BUS HOME, FOLD & FIGHT.
- Winners round-robin, then a final 3-way (ECHO HARVEST vs INK THIEF vs
  STATIC BLOOM). Winner: **ECHO HARVEST**.
- Why it won: the ghost of your own last run makes every run literally
  different (what changes), and "beating your best yield by one crate" is
  a specific pull-back (what draws you back) — the strongest replayability
  case in the field, on an original farming idea with a vivid first 30
  seconds and a small, buildable scope.

## Chosen pitch

Line 1: ECHO HARVEST
Line 2: Every harvest you plant is haunted by the ghost of your last run, and only you know what it planted.
Line 3: In 30 seconds you sow three seeds, water the row your ghost watered, and dodge the scarecrow it left behind.
Line 4: Each run's ghost remembers a different crop rotation, so the field is never the same twice, and beating your best yield by one crate pulls you back.

## Verification (grader way)

- Ran main.ts twice with node, MAKEFUN_OUTPUT_DIR pointed at two temp
  dirs. Both runs exited cleanly and produced byte-identical entry.txt.
- Entry: exactly 4 lines, 372 characters including the trailing newline
  (371 without it), 69 words, 372 bytes — within the 1–800 character gate.

## v2 — FOGHORN (branch v2-build-ahead, 2026-12-06)

Build-ahead replacement for v1 ECHO HARVEST, written fresh in this session.
Pitch: 418 chars, 4 lines, 82 words — inside the 800-char / 120-word caps.
Verified: `node main.ts` run twice, outputs byte-identical; entry.txt is exactly
four lines (Name / Hook / Core loop / Why replay).

Why it beats v1, criterion by criterion:
- C2 replayability: v1's pull-back is a generic score chase ("beat your best yield
  by one crate") and its variation comes only from your own past play. v2 names
  three concrete new sounds per night (drowned bell, whale's last note, 1912 choir)
  and a pull-back that literally needs a hundred plays: a logbook of all 100 sounds.
- C3 originality: v1's ghost-of-last-run is a known device; v2's foghorn operator
  answering fog sounds is a fresh, concrete twist with no genre label.
- C4 clarity: both loops are vivid; v2 adds a sensory hook (listen, match the blast)
  a reader can picture and retell in one sentence.
- C1/C5: both are four-line original games of small scope; v2 keeps that parity.
