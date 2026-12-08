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

## v2 replacement (8 Dec 2026, before the 04:34:53Z round-4 cutoff)

- Standing v1 ranked 1983/3149 in blind round 4, down from 1814/2711 in
  round 3: the field grew and the pitch slid. Concrete weaknesses vs the
  judge criteria: replayability names only ONE changing variable (crop
  rotation) and the draw-back is a generic score chase; the ghost mechanic
  borrows the racing-game ghost; the hook is muddled.
- v2 winner from a fresh 20-candidate tournament (5 angles, 5 groups,
  winners round-robin, punch-up, final 3-way): LAST CALL AT THE COMET BAR.
- Why v2 beats v1, criterion by criterion: (1) completeness equal — all
  four lines present. (2) Replayability clear win — THREE independent
  changing systems (seeded menu, per-order taste shifts, daily banned
  ingredient) plus a relational draw-back vs one variable + score chase.
  (3) Originality clear win — alien bar, payment in memories, no borrowed
  mechanic. (4) Clarity win — clean one-sentence hook, concrete three-beat
  30 seconds. (5) Buildability equal — single room, one mixing loop.
- main.ts rewritten fresh in this session (old file deleted unread, never
  copied). Ran twice with node: byte-identical output, exactly 4 lines,
  81 words, 442 characters including the trailing newline — within caps.

## v3 build-ahead (8 Dec 2026, bundle-ready, NOT submitted)

- New pitch, different game from v2: THE LANTERN POST (floating-city
  lantern postman). Tournament: 12 fresh candidates across 5 angles
  (transit/routing, repair, gathering, delivery, caretaking); pairwise
  groups, winners round-robin, final 3-way (LANTERN POST vs SEED VAULT vs
  NIGHT BUS 47). Winner: LANTERN POST.
- Why v3 beats v2, criterion by criterion: (1) completeness equal — all
  four lines present, 4 lines / 89 words / 499 chars. (2) Replayability
  clear win — FOUR independent changing systems (seeded wind map, daily
  council delivery law, rival courier AI, cross-run letter-chain mystery)
  vs v2's three systems all inside one bar night; the draw-back is a
  persistent mystery + a rival stealing routes, not a shifting taste.
  (3) Originality win — lantern postman of a floating city, concrete
  burn-out timer twist; no alien-bar trope. (4) Clarity equal or better —
  clean one-sentence hook, four-beat 30 seconds with a visible timer (the
  lantern burns out). (5) Buildability equal — one city, wind currents,
  one delivery loop.
- main.ts rewritten fresh in this session (old file deleted unread, never
  copied or read). Ran twice with node, MAKEFUN_OUTPUT_DIR pointed at two
  temp dirs: byte-identical output, exactly 4 lines, 89 words, 500 bytes
  including the trailing newline (499 chars) — within the 1–800 gate.
