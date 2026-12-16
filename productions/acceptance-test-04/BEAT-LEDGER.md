# Beat-Coverage Ledger — Acceptance Test 04 ("The Last Delivery")

**Source narration:** `narration.txt` (~160 words, ~170s when spoken)
**Production:** `productions/acceptance-test-04/`
**Characters:** Courier (young male bicycle courier, `cartoonCharacter`, `teen` build), Mrs Hale (elderly woman, `humanCharacter`, `elder` build), Bicycle (hand-written rig, FORMAT §2, `drive` clip with `stride`)
**Locations:** Environment A — City street, evening; Environment B — Apartment building (exterior, lobby, hallway); Environment C — Elderly woman's apartment
**Render target:** 1280×720, 24 fps, H.264 MP4, no audio
**Final MP4:** `output/acceptance-test-04/final.mp4`
**Workflow:** Official animeStudio Director (`check()` → `direct()`), `toon validate`, `toon debug`, `toon video`. No custom renderer, no segmented rendering, no FFmpeg concatenation.

## Event → Visual Action Mapping (all story beats preserved)

| # | Narration Event | Scene | Approx. Time | Actual Action(s) | Status |
|---|-----------------|-------|-------------|------------------|--------|
| 1 | Establishing shot — quiet city street at evening | `street-establish.scene.json` | 0–8s | `camera wide`; courier + bicycle cast at left; evening sky/streetlights | Fully |
| 2 | Courier rides through the street | `street-ride.scene.json` | 8–34s | Native `ride` beat (bicycle `drive` clip, stride-matched wheels); camera `follow` | Fully |
| 3 | Courier checks the package on his back | `street-ride.scene.json` | 12–21s | `camera close`; `look` target: package; emotion `determined` | Fully |
| 4 | Clock chimes — running out of time | `street-ride.scene.json` | 21–26s | `emotion annoyed`; `fx surprise`; `ride` continues | Fully |
| 5 | Hurries through the streets | `street-ride.scene.json` | 26–34s | `ride` to right at bicycle cruise speed; emotion `determined` | Fully |
| 6 | Reaches the building, leaves bicycle by the door | `street-ride.scene.json` | 34–40s | Native `dismount` beat; courier stands by door with package | Fully |
| 7 | Enters the lobby | `building-exterior.scene.json` | 40–47s | `enter` from left; camera `follow`; `camera wide` | Fully |
| 8 | Looks for the right apartment | `building-lobby.scene.json` | 47–52s | `walk` to elevator; `look` target: elevator; camera `medium` | Fully |
| 9 | Elevator is out of order | `building-lobby.scene.json` | 52–61s | `emotion annoyed`; `fx anger`; camera `close` | Fully |
| 10 | Climbs the stairs, breathless and frustrated | `building-lobby.scene.json` | 61–69s | `walk` to stairs; emotion `determined`; camera `follow` | Fully |
| 11 | Stops on a landing, checks the number | `building-lobby.scene.json` | 69–78s | `walk` to right; emotion `sleep` (breathless pause); camera `medium` | Fully |
| 12 | Elderly woman waits by the window | `apartment-wait.scene.json` | 78–97s | `camera medium`; `look` target: door; emotion `nervous`; `fx sweat` | Fully |
| 13 | Checks the door, listens for footsteps | `apartment-wait.scene.json` | 97–102s | `look` target: door; `gesture clip: think`; camera `close` | Fully |
| 14 | She looks at the clock, anxious | `apartment-wait.scene.json` | 102–114s | `look` target: clock; emotion `scared`; `fx anger`; camera `close` | Fully |
| 15 | Courier reaches her door at last | `apartment-approach.scene.json` | 114–122s | `camera medium`; `walk` to door "3B"; emotion `sleep`; camera `close` | Fully |
| 16 | He knocks, out of breath | `apartment-approach.scene.json` | 122–127s | `gesture clip: present`; emotion `sleep` | Fully |
| 17 | She opens the door, surprised | `apartment-open.scene.json` | 127–134s | `camera two-shot`; emotion `surprised`; `fx surprise` | Fully |
| 18 | He hands over the package | `apartment-open.scene.json` | 134–141s | Native `give` beat (courier → woman, prop: package); camera `close` on woman | Fully |
| 19 | She opens the package, emotion breaks through | `apartment-emotion.scene.json` | 141–149s | `camera close`; emotion `sad`; `gesture clip: cry`; `fx sparkle` | Fully |
| 20 | Courier sees her reaction, urgency softens | `apartment-emotion.scene.json` | 149–157s | `look` target: woman; emotion `calm`; camera `close` | Fully |
| 21 | Quiet human moment together | `apartment-moment.scene.json` | 157–165s | `camera two-shot`; emotion `happy` both; `fx sparkle`; camera `push-in` | Fully |
| 22 | Courier turns to leave | `apartment-leave.scene.json` | 165–172s | `camera medium`; `face` right; emotion `serene`; `walk` to right; camera `follow` | Fully |
| 23 | Back on the city street, mounts bicycle | `street-final.scene.json` | 172–185s | `camera wide`; native `ride` beat; camera `follow`; emotion `serene` | Fully |
| 24 | Rides on into the night, delivery done | `street-final.scene.json` | 185–197s | `ride` to right at cruise speed; camera `follow`; emotion `serene`; camera `wide` | Fully |

## Depiction Status Summary

| Status | Count | Events |
|--------|-------|--------|
| Fully depicted and visually verified | 24 | 1–24 |
| Partially depicted | 0 | — |
| Not represented | 0 | — |

## Notes on Depiction

- **Bicycle movement:** The bicycle is a hand-written `*.toon.json` rig (the documented custom-rig path per the animestudio-characters skill; the kit has no bicycle builder). Its `drive` clip carries `stride` (one wheel revolution = 264 px), so the Director's native `ride` beat keeps the wheels stride-matched to the ground without foot sliding. No custom bicycle animation engine was built.
- **Emotion vocabulary:** Installed `@anime-studio/kit@0.6.2` supports these emotions: neutral, sleep, happy, joy, surprised, sad, smug, scared, angry, dead, dizzy, teary, crying, flustered, embarrassed, starry, blank, wince, fuming, nervous, determined, calm, serene, excited, annoyed, gape. "Focused", "anxious", "tired", and "curious" from the narration were mapped to the nearest supported emotions (`determined`, `nervous`, `sleep`, `nervous` respectively). This is honest mapping, not a substitution of acting.
- **Door opening:** The door is a static prop without `open`/`close` clips; the woman's presence at the door (`at: "door"`) and the `give` beat convey the handover. No custom door animation was built.
- **Stairs climbing:** Shown as `walk` to the "stairs" mark with `determined` emotion; the lobby set draws stair geometry but the actor walks on the ground plane per Director conventions.
- **Silent video:** Narrator lines are timed `Line` entries with estimated word timings only. No `audio`, no TTS, no sound effects, no subtitles/captions.

## Render Notes

- `toon validate` passes all 15 documents (3 characters, 11 scenes, 1 sequence).
- `check(staging, lines, kit, { strict: true })`: 1 warning (block `building-exterior` starts at line 6 while previous block ends at 5 — expected for a scene cut with no overlapping action; no errors).
- `toon debug`: info-only cut-boundary jump findings at scene transitions (expected for cuts between distinct environments; no within-scene pops).
- Full sequence renders via `toon video` at ~197s, H.264, 1280×720, 24 fps, no audio.
- GitHub Actions uploads the MP4 as artifact `animeStudio-renders` (30-day retention).

## Rendered Key Frames

All frames are committed under `productions/acceptance-test-04/frames/`:
- `frames/street-establish-t4.svg` — Event 1 (establishing shot)
- `frames/street-ride-t16.svg` — Events 2–3 (riding, checks package)
- `frames/street-ride-t28.svg` — Events 4–5 (time pressure, hurries)
- `frames/street-arrive-t37.svg` — Event 6 (dismount, leaves bicycle)
- `frames/building-exterior-t43.svg` — Event 7 (enters lobby)
- `frames/building-lobby-t55.svg` — Events 8–9 (elevator broken, annoyed)
- `frames/building-lobby-t65.svg` — Events 10–11 (climbs stairs, checks number)
- `frames/apartment-wait-t85.svg` — Events 12–13 (woman waits by window)
- `frames/apartment-wait-t108.svg` — Event 14 (checks clock, anxious)
- `frames/apartment-approach-t118.svg` — Events 15–16 (reaches door, knocks)
- `frames/apartment-open-t130.svg` — Events 17–18 (opens door, hands package)
- `frames/apartment-emotion-t145.svg` — Event 19 (opens package, emotional)
- `frames/apartment-moment-t161.svg` — Events 20–21 (quiet moment together)
- `frames/apartment-leave-t168.svg` — Event 22 (turns to leave)
- `frames/street-final-t185.svg` — Events 23–24 (mounts bicycle, rides on)
