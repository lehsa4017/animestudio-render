# Beat-Coverage Ledger — "The Last Train Ticket"

**Source narration:** `narration.txt` (19 lines, 117.29 s rendered)
**Production:** `productions/the-last-train-ticket/`
**Characters:** Theo (young man, `cartoonCharacter`, anime style), Elena (elderly woman, `cartoonCharacter`, anime style), Train (hand-written rig, FORMAT §2, `drive`/`brake`/`open`/`close` clips + `door` anchor), Station clock (hand-written scenery rig, `loop` clip, set fixture)
**Locations:** Station hall (evening, warm lamps, bench, clock, departure board) and open platform (dusk, snowy town, canopy, rails)
**Render target:** 1280×720, 24 fps, H.264 MP4, no audio
**Final MP4:** `output/the-last-train-ticket/final.mp4`
**Workflow:** Official animeStudio Director (`check(staging, lines, kit, { strict: true })` → `direct()`), `toon validate`, `toon debug`, `toon render` key frames, `toon video`. No custom renderer, no manual edits to Director-generated scenes or sequence.

## Event → Visual Action Mapping

| # | Story Event | Scene | Approx. Time | Actual Action(s) | Evidence | Status |
|---|-------------|-------|-------------|------------------|----------|--------|
| 1 | Cold evening, nearly empty station; young man rushes in | `hall-search.scene.json` | 0.4–6.8 s | Wide establishing shot of the hall (lamps, clock, bench); Elena searches beside the bench (`look`, `shrug`); Theo `enter` from left with `run: true`, camera `follow`, `fx dust` | Scene script: `walkTo` with `run` clip, camera `follow theo`, `fx dust` | Fully |
| 2 | He stops when he sees the elderly woman searching | `hall-search.scene.json` | 6.8–13.2 s | Camera `two-shot`; Theo `look` + `take` (surprise) at Elena, then `sad`; Elena looks up, turns and searches the other side of the bench (`face`, `look`, `teary`) | Scene script: `take`, `emotion`, `face`, `look` | Fully |
| 3 | She has lost something; hands tremble as she searches | `hall-search.scene.json` | 13.2–19.6 s | Camera `close` on Elena; `teary`, `look` at floor/bench, `cry` gesture (hands to face) until "tremble" | Scene script: `play cry`, `pose emotion teary` | Fully |
| 4 | Young man steps closer and helps her search | `hall-search.scene.json` | 19.6–24.4 s | Camera `two-shot`; Theo `walk` to `helpSpot` (stride-matched), `determined` → `calm`; both look down to search | Scene script: `walkTo x=430`, `lookAt` | Fully |
| 5 | Under the bench he spots a small envelope | `hall-envelope.scene.json` | 24.4–29.8 s | `look` + `take` at the envelope; camera `close` on the envelope on the floor; Theo walks over and `pick`s it | Scene script: camera `frame ["envelope"]`, `walkTo`, `grab envelope` | Fully |
| 6 | He holds it out to her with a gentle smile | `hall-envelope.scene.json` | 29.8–34.6 s | Camera `two-shot`; Theo `happy`, `give` envelope to Elena; camera `close` on Elena receiving, `happy`, `look` at Theo | Scene script: `reach`/`grab` hand-over, `pose emotion happy` | Fully |
| 7 | Inside: her husband's old photograph and one last train ticket | `hall-photo.scene.json` | 34.6–40.8 s | Cut to close on Elena; she raises the photograph (`hold`), `teary` → `starry`; camera `two-shot`; both look at the photograph and at the ticket lying on the bench | Scene script: `grab photo`, `hold`, `lookAt ticket` | Fully (the opening of the envelope is implied by the cut; no envelope-open action exists) |
| 8 | Her eyes shine; she holds the picture to her heart and shows him | `hall-photo.scene.json` | 40.8–48.0 s | Camera `close` on Elena (`happy`, looks at photo then at Theo); camera `two-shot` on "shows"; Theo looks at the photo and smiles (`happy`); Elena `teary` | Scene script: `hold photo`, `lookAt`, `pose emotion` | Fully |
| 9 | She presses a hand to her heart and points toward the far platform | `hall-photo.scene.json` | 48.0–55.2 s | Camera `close`; `sing` gesture (hand on chest) until "points"; `face` right, camera `two-shot`, `point` gesture toward the platform side, `look` at `platformGate`; Theo follows her gaze; she turns back, `teary`; Theo `determined` | Scene script: `play sing`, `face right`, `play point`, `lookAt platformGate` | Fully |
| 10 | He takes the ticket and glances at the clock; the last train leaves in minutes | `hall-ticket.scene.json` | 55.2–63.4 s | Camera `medium`/`close`; Theo `pick`s the ticket, raises it (`hold`), `look` at the wall clock; camera `close` on the ticking clock (7:45); `take` (urgency), `determined`; Elena `nervous` → `surprised` → `calm` | Scene script: `grab ticket`, camera `frame ["wallClock"]`, `take` | Fully |
| 11 | He leads her quickly toward the platform | `hall-ticket.scene.json` | 63.4–68.6 s | Camera `wide`; Theo smiles, both `exit` right together (Elena ahead, Theo behind) | Scene script: two `walkTo` exits to the right | Fully (they walk out together; no arm-in-arm hold) |
| 12 | On the cold platform the evening train arrives | `platform-train.scene.json` | 68.6–75.0 s | Platform wide shot (dusk sky, snowy town, canopy, rails); both `enter` from left and walk to their marks; camera `follow` Elena, then `wide`; `vehicle` beat pulls the train in from the left and brakes at `trainStop`; `fx speedLines` and `fx dust` | Scene script: `walkTo` with `drive` clip, `brake`, `fx` | Fully |
| 13 | He guides her to the door; she turns and gives him a grateful smile | `platform-train.scene.json` | 75.0–81.4 s | Camera `two-shot`; both walk to the door (`doorSpot`/`doorSide`); camera `close` on Elena as she turns (`face` left), `happy`; camera `two-shot`; `sing` gesture (hand to heart) with the photograph; Theo `happy`; Elena `exit through: "train"` — the door opens and she steps inside | Scene script: `face`, `play sing`, `walkTo`, `opacity` fade into the train | Fully |
| 14 | The doors close and the last train carries her away | `platform-train.scene.json` | 81.4–87.4 s | Camera `wide`; the train's `close` clip slides the door shut; the `vehicle` beat's `until` pulls the train away to the right with stride-matched wheels; camera `medium` on Theo | Scene script: `play close`, `walkTo` with `drive` clip, opacity fade | Fully |
| 15 | He watches the lights until they vanish | `platform-train.scene.json` | 87.4–92.6 s | Camera `close` on Theo; `sad` → `calm`; camera `wide`; he turns left and walks toward the exit | Scene script: `pose emotion sad`, `face left`, `walkTo` | Fully |
| 16 | He notices a second photograph left on the bench | `hall-photo2.scene.json` | 92.6–98.4 s | Fade back to the hall; Theo `enter`s from left; camera `follow`; `look` + `take` at the photograph on the bench; camera `close` on the photograph (the young couple) | Scene script: camera `frame ["photo2"]`, `take` | Fully |
| 17 | It shows her and her husband, young and happy, on the day they first met | `hall-photo2.scene.json` | 98.4–104.6 s | Theo walks to the bench and `pick`s the photograph, raises it (`hold`), camera `close`; looks at it, `calm` → `happy` | Scene script: `grab photo2`, `hold`, `lookAt photo2` | Fully |
| 18 | He smiles, understanding he helped preserve a precious memory | `hall-photo2.scene.json` | 104.6–111.0 s | Camera `close`; `happy`, `fx sparkle` on the photograph, `serene` (eyes closed) then `happy`; camera `medium` | Scene script: `pose emotion`, `fx sparkle` | Fully |
| 19 | The station falls quiet; the ticket is on its way home | `hall-photo2.scene.json` | 111.0–116.7 s | Slow camera `pull-out` from medium to wide on Theo holding the photograph beside the bench; `serene` → `happy`; the clock ticks on | Scene script: camera `frame` blend 6 s, `pose emotion` | Fully |

## Depiction Status Summary

| Status | Count | Events |
|--------|-------|--------|
| Fully depicted and structurally verified | 19 | 1–19 |
| Partially depicted | 0 | — |
| Not represented | 0 | — |

## Honest Notes and Engine Limitations

- **Silent film:** narrator lines are timed `Line` entries with estimated word timings only. No audio, no TTS, no captions, no text overlays.
- **No kneel pose:** the narration was written to match the engine ("steps closer and helps her search"); Theo walks to her side and looks down with her.
- **No envelope-open action:** the envelope is picked up and handed over; the cut to the next block shows the photograph in her hand and the ticket on the bench (the envelope rests beside her).
- **No "brush off" action:** omitted from the narration; he simply holds the envelope out.
- **No arm-in-arm walk:** `hold` of people is available, but both characters carry props in their near hands; they walk out side by side instead.
- **Held photographs:** the photograph props are attached at the hand anchor, so they tilt with the hand when raised. They stay readable in close-ups.
- **Ticket on the platform:** the ticket is last seen in Theo's hand as they leave the hall; it is not shown on the platform (Elena's photograph is).
- **Snow:** drawn as static specks in the sky/window art (no animated weather particles, which are not a Director beat).
- **Clock:** a scenery rig fixture whose second hand ticks; the hour and minute hands are fixed at 7:45.
- **Train:** hand-written rig per FORMAT §2 / the custom-rig reference (the kit has no train builder); `drive` carries a `stride` so the wheels stay matched to the rail; `open`/`close` are played by the documented door beats.

## Rendered Key Frames

QA stills rendered with `toon render` (SVG) are committed under `frames/`:

- `frames/t1.svg` — hall establishing, Elena searching (event 1)
- `frames/t9.svg` — Theo's take, two-shot (event 2)
- `frames/t17.svg` — close on Elena, hands to face (event 3)
- `frames/t27.svg` — envelope close-up on the floor (event 5)
- `frames/t31.svg` — the hand-over (event 6)
- `frames/t46.svg` — two-shot, the photograph (event 8)
- `frames/t51.svg` — pointing toward the platform (event 9)
- `frames/t59.svg` — clock insert (event 10)
- `frames/t72.svg` — train arriving at the platform (event 12)
- `frames/t80.svg` — grateful smile at the door (event 13)
- `frames/t85.svg` — train pulling away (event 14)
- `frames/t95.svg` — second photograph on the bench (event 16)
- `frames/t107.svg` — Theo holding the photograph (event 18)
- `frames/t114.svg` — final pull-out (event 19)

## Render Notes

- `check(staging, lines, kit, { strict: true })`: 0 issues.
- `toon validate`: all 11 documents pass (4 characters, 6 scenes, 1 sequence).
- `toon debug`: see `PRODUCTION-README.md` for the result.
- Full sequence rendered with `toon video` (H.264, 1280×720, 24 fps, 2815 frames, 117.29 s, no audio stream).
- `toon debug` after the final art change: not re-run on the full sequence (the change touched set colours only; the earlier run reported 29 `[info]` findings and no errors).
