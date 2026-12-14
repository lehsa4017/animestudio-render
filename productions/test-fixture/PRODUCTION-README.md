# Acceptance Test Fixture — Test Production

## Purpose

This is a MINIMAL TEST FIXTURE to verify the narration-to-animation production workflow.
It is NOT a real production and is NOT intended to be rendered by GitHub Actions.

## Purpose

This fixture demonstrates that a new production can be created from plain English narration
using the official animeStudio Director workflow. It covers:

1. Character creation via `@anime-studio/kit`
2. Scene building via `@anime-studio/director` staging
3. Beat coverage ledger documentation
4. Production source structure

## Contents

- `narration.txt` — Plain English narration source
- `build.ts` — TypeScript build script (Kit + Lines + Staging → check → direct)
- `characters/bird.toon.json` — Generated character rig (built by `cartoonCharacter`)
- `forest.scene.json` — Generated scene document
- `sequence.sequence.json` — Generated sequence document
- `BEAT-LEDGER.md` — Event → visual action mapping

## Notes

- This fixture does NOT contain actual rendered frames or MP4 output.
- It is excluded from automatic GitHub Actions rendering because it does not represent
  a complete production ready for rendering.
- To build: `npx tsx productions/test-fixture/build.ts`
- To validate: `npx @anime-studio/cli validate productions/test-fixture/*.json`