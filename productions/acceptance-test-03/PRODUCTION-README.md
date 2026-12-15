# Acceptance Test 03 — "A missed train"

## Source
Narration: `narration.txt` (~120 words, ~57s)

## Beat Coverage
See `BEAT-LEDGER.md` for the full event → visual action mapping.

## Files
- `characters/traveler.toon.json` — young traveler (`cartoonCharacter`, teen build)
- `characters/train.toon.json` — commuter train rig (hand-written, FORMAT §2; `drive`/`open`/`close` clips)
- `platform.scene.json` — railway platform scene (single continuous scene)
- `sequence.sequence.json` — Director-generated sequence (1 shot, 57.41s)
- `build.ts` — kit + lines + staging → `check()` → `direct()`

## Render
```bash
./node_modules/.bin/toon video sequence.sequence.json -o output/acceptance-test-03/final.mp4
```

## Notes
- Silent video (narrator lines are timed entries only; no audio).
- Native `do: "run"` beat for the run; native `vehicle from` beat for the train departure.
- Train rig is hand-written (FORMAT §2); the kit has no train builder.
- All animation is Director-generated; no manual scene modification.
