# Acceptance Test 02 — Narration-to-Animation

## Source
Narration: `narration.txt` (~190 words)

## Beat Coverage
See `BEAT-LEDGER.md` for the full event → visual action mapping.

## Files
- `characters/eli.toon.json` — human courier (cartoonCharacter)
- `characters/dog.toon.json` — small brown dog (animalCharacter)
- `street.scene.json` — city street scene
- `shelter.scene.json` — bus shelter scene
- `apartment.scene.json` — apartment interior scene
- `sequence.sequence.json` — Director-generated sequence

## Render
``ash
./node_modules/.bin/toon video sequence.sequence.json -o output/acceptance-test-02/final.mp4
``
## Notes
- No lighting block (resvg crash with rigged characters, upstream 0.6.2 bug)
- No rain particles (dog + rain crashes resvg); rain drawn as SVG streaks
- Silent video (no audio per workflow rules)
