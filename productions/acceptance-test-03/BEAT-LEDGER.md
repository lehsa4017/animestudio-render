# Beat-Coverage Ledger — Acceptance Test 03 ("A missed train")

**Source narration:** `narration.txt` (~120 words, ~57s when spoken)
**Production:** `productions/acceptance-test-03/`
**Characters:** Traveler (young male, `cartoonCharacter`, `teen` build), Train (hand-written rig, FORMAT §2, `drive`/`open`/`close` clips)
**Locations:** Railway platform (night, rainy)
**Render target:** 1280×720, 24 fps, H.264 MP4, no audio
**Final MP4:** `output/acceptance-test-03/final.mp4`
**Workflow:** Official animeStudio Director (`check()` → `direct()`), `toon validate`, `toon video`. No custom renderer, no segmented rendering, no FFmpeg concatenation.

## Event → Visual Action Mapping (all 8 required moments preserved)

| # | Narration Event | Scene | Approx. Time | Actual Action(s) | Evidence | Status |
|---|-----------------|-------|-------------|------------------|----------|--------|
| 1 | Establishing shot of rainy platform | `platform.scene.json` | 0–7.5s | `camera wide`; static train present, rain streaks, departure display lit | `toon validate` ok; scene graph has platform layers + train actor | Fully |
| 2 | Traveler walks into the scene | `platform.scene.json` | 7.5–14s | `enter` from left; `walk` clip; camera `follow` | Scene script: `walkTo` clip `walk`, camera `follow traveler` | Fully |
| 3 | Notices train, eyes go wide | `platform.scene.json` | 14–20s | `look target:train`; `take` (anticipation → surprise); emotion `surprised` | Scene script: lookAt train, `take` reaction, emotion surprised, camera `close` | Fully |
| 4 | Hurries toward train running | `platform.scene.json` | 20–26s | Native `run` beat (clip `run`, natural stride speed); camera `follow`; `fx dust` | Scene script: `do: "run"` walkTo clip `run`, speed from rig run clip stride/duration | Fully |
| 5 | Train doors shut, train pulls away | `platform.scene.json` | 26–35s | `fixture close` (door clip slides shut); native `vehicle from:trainStop` departs (drive clip, wheels spin, pulls away off-screen) | Scene script: fixture close, vehicle from trainStop dir right; engine eval: wheels rotate, train x 458→2985, opacity→0 | Fully |
| 6 | Realizes he missed it | `platform.scene.json` | 35–43s | `look target:train` (watching depart); emotion `sad` | Scene script: lookAt train, emotion sad, camera close | Fully |
| 7 | Disappointment, pause, recovery | `platform.scene.json` | 43–47s | `gesture facepalm`; emotion `calm`; pause | Scene script: facepalm clip, emotion calm | Fully |
| 8 | Turns and walks away | `platform.scene.json` | 47–57s | `face direction:left`; `exit` left; camera `wide` | Scene script: face left, exit left, camera wide | Fully |

## Depiction Status Summary

| Status | Count | Events |
|--------|-------|--------|
| Fully depicted and structurally verified | 8 | 1–8 |
| Partially depicted | 0 | — |
| Not represented | 0 | — |

## Notes

- **Native `run` beat:** `do: "run"` is a documented Director beat (DIRECTOR.md beats table, `ACTIONS` vocabulary) implemented in the locked `@anime-studio/director@0.6.2` (`beat.js` `case "run"`). `speedOf` computes the rig's natural run speed from its `run` clip `stride`/`duration`. No post-processing of Director output was performed; the generated scene uses `walkTo clip:"run"` directly.
- **Train departure:** The documented `vehicle` beat with `from: "trainStop"` makes a rig stand at the platform from the block's first frame and pull away on the beat's moment (DIRECTOR.md "Vehicles that stop"). The train rig is hand-written per FORMAT §2 / the animestudio-characters "custom-rig" reference (the documented path for objects the kit builders cannot make). Its `drive` clip carries `stride` so wheels stay stride-matched to the rail; `open`/`close` clips are played by the documented `fixture` beat. Actual train movement (x 458→2985, opacity→0, wheels rotating) verified via the official engine's `evaluateScene`.
- **No narration/audio:** Silent video; narrator lines are timed `Line` entries with estimated word timings only. No `audio`, no TTS, no sound effects, no subtitles/captions.

## Rendered Key Frames

Commit QA frames under `productions/acceptance-test-03/frames/` (produced with `toon render`, SVG):

- `frames/t3.svg` — Event 1–2 (establishing shot, traveler enters)
- `frames/t15.svg` — Event 3 (notices train, surprised take, close-up)
- `frames/t29.svg` — Event 4 (running toward train, dust FX)
- `frames/t33.svg` — Event 5 (doors close, train pulls away)
- `frames/t44.svg` — Event 6–7 (watches depart, sad facepalm)
- `frames/t51.svg` — Event 8 (turns and walks away)

## Render Notes

- `toon validate` passes all 4 documents (2 characters, 1 scene, 1 sequence).
- `check(staging, lines, kit, { strict: true })`: 0 issues.
- `toon debug`: expected info-only cut findings (none — single continuous scene).
- Full sequence renders via `toon video` at 57.41s, H.264, 1280×720, 24 fps, no audio.
- Single continuous scene (one location, continuous action); camera cuts inside it, no cross-scene continuity problems.
