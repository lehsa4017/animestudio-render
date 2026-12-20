# 47 OPEN TABS — production notes

Silent animated episode, authored as one official animeStudio `toon-sequence` with the official
Director workflow (staging + timed lines + kit → `check(strict)` → `direct` → `toon validate` → `toon video`).
No custom renderer, no local render, no audio, no captions, no subtitles, no speech balloons.

- Format: `toon-sequence` · 1280×720 · 24 fps · H.264 · **no audio**
- Length: **17.85 min** (1070.9 s) · 248 timed lines · 60 blocks / 60 scenes · 6 replay cuts
- Production folder: `productions/47-open-tabs/`

## Files

| File | Role |
|---|---|
| `narration.txt` | The full original narrative with `[beat]` / `[PAUSE 2s]` markers (never shown on screen). |
| `script-lines.ts` | `SCRIPT` (speaker, text, pause) → `buildLines()` → timed `Line[]` (word timings, ~0.35 s gaps, holds for pauses). |
| `art.ts` | SVG art: sets (`room`, `living`, `kitchen`, `browser47`, `browser1`, `mailInbox`, `mailNorthline`, `mailSent`, `mailInvite`, `portfolio`, `folderGrid`, drawer, clock) and props (cup, notes, papers, the 53-mark sheet, phone, folder, packing boxes, book, list, cursor, project cards). |
| `beats.ts` | Helpers: `L` (line start), `Wd` (word), `En` (line end), `bt` (beat). |
| `blocks-a.ts` … `blocks-d.ts` | The 60 staged `Block`s (locations, cast, props, camera, beats, transitions, mood). |
| `build.ts` | Builds the two rigs once (`cartoonCharacter` in the anime register), the `Kit`, the `Staging` with the 5 replay `Cut`s, runs `check(…, { strict: true })`, `direct()`, and writes `characters/`, `*.scene.json`, `sequence.sequence.json`. Prints the check result and exits 1 on any error. |
| `characters/` | `miles.toon.json`, `dylan.toon.json`, `drawer.toon.json`, `clock.toon.json`. |
| `*.scene.json` | 60 scene documents, one per block. |
| `sequence.sequence.json` | The one episode sequence (60 shots + 6 silent replay shots). |
| `BEAT-LEDGER.md` | Per-block ledger with start times, line ranges, beat counts, replay cuts and continuity anchors. |

## Rebuild and check

```bash
npx tsx productions/47-open-tabs/build.ts            # check(strict) + direct + write documents
npx toon validate productions/47-open-tabs/characters/*.toon.json \
  productions/47-open-tabs/*.scene.json productions/47-open-tabs/sequence.sequence.json
```

Last run: `check(strict)` → **0 issues, 0 errors**; `toon validate` → **65/65 ✓**.

## Render

```bash
npx toon video productions/47-open-tabs/sequence.sequence.json -o output/47-open-tabs/final.mp4
```

The same command runs in GitHub Actions (`.github/workflows/render.yml`) on push to a production
branch or by `workflow_dispatch` with `sequence = productions/47-open-tabs/sequence.sequence.json`.
The artifact is `animeStudio-renders-47-open-tabs`.

## Kit

`@anime-studio/core`, `@anime-studio/kit`, `@anime-studio/director`, `@anime-studio/cli` **0.6.2**, `tsx` 4.23.15.

- Miles: blue hoodie, dark pants, light sneakers; Dylan: green shirt, dark pants, dark canvas shoes; both `cartoonCharacter(look, { style: "anime" })`, reused in every block at scale 0.72.
- Narrator (voice-over lines) plus Miles and Dylan as speakers; the episode has no audio track, so speech produces acting and lip flaps only.
- Director `missing` list in `build.ts` records the three staging gaps honestly: no dedicated typing clip (replaced by `talk`/`point`/`texting`/`read`), no beat that puts a prop down on a table (props sit on set marks), and no hand-on-handle drawer opening (the drawer rig plays its own `open`/`close` clips on a `fixture` beat).
