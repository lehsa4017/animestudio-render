# AGENTS.md — animeStudio narration-to-animation workflow

## Purpose

This repository turns plain English narration into a complete animated MP4 using the official animeStudio engine (`@anime-studio/core`, `@anime-studio/kit`, `@anime-studio/director`, `@anime-studio/cli`) and the five official Agent Skills.

When the user supplies narration, **you** perform the entire creative production. You do not ask the user to write scripts, TypeScript, JSON, staging, character definitions, coordinates, camera instructions, or animation commands. The user supplies plain English story text. Kilo performs the work.

## The five official Skills (required)

All five are installed in `.kilo/skills/`. You must read and use them — do not merely mention them:

- `.kilo/skills/animestudio/SKILL.md` — pipeline: character → scene → frame → video, `toon validate`/`describe`/`debug`/`render`/`video`
- `.kilo/skills/animestudio-characters/SKILL.md` — `cartoonCharacter()`, `humanCharacter()`, `animalCharacter()`, `birdCharacter()`, `blobCharacter()`, `livingPropCharacter()`; rig controls, clips, emotions, views, anchors
- `.kilo/skills/animestudio-sets/SKILL.md` — SVG layers, parallax, ground, props, lighting, camera, FX
- `.kilo/skills/animestudio-script/SKILL.md` — narration → visual plan → scenes/shots → Director staging
- `.kilo/skills/animestudio-animation/SKILL.md` — clips, walks/runs (`walkTo`), gestures, emotions, prop handling, timing

Before authoring any character, set, or staging, read the relevant Skill's `references/` files (`writing-for-animation.md`, `director.md`, `shots-and-editing.md`, `clips.md`, `locomotion.md`, `scene-fields.md`, `lighting-camera.md`, `fx.md`).

## Permanent production workflow

Execute every stage yourself, in order:

1. **Read the entire narration** — story intent, all meaningful events, locations, characters, emotions, timing.
2. **Create a beat-coverage ledger** — map every meaningful story event to a visual action, scene, and approximate time. Do not omit or silently simplify any event.
3. **Write the visual plan** — beat sheet, scene list, shot plan, camera direction (internal production material).
4. **Build the kit** — characters via `@anime-studio/kit` builders; sets via `animestudio-sets`; props, furniture from the kit.
5. **Build Lines** — timed narration entries from the text (estimated word timings when no audio).
6. **Build Staging** — Director `Staging` (blocks, beats, cast, places as marks/people — never coordinates).
7. **Validate** — `check(staging, lines, kit)`, fix all errors, review warnings, run `strict: true` before rendering.
8. **Generate** — `direct(staging, lines, kit)` → `sequence` + `scenes`.
9. **Validate documents** — `toon validate` on every scene and the sequence.
10. **Debug** — `toon debug` on the sequence and scenes.
11. **Preview key frames** — `toon render` on 2–3 representative beats; fix staging/composition problems.
12. **Render** — `toon video <sequence-file> -o <output>.mp4` only (official renderer; no custom pipeline, no Remotion, no SVG→PNG→FFmpeg workaround).
13. **Verify** — `ffprobe` on the MP4 (H.264, 1280×720, 24 fps, duration, no audio stream).
14. **Deliver** — push production source and deliver MP4 through GitHub Actions artifact or Release asset.

## Where files go

Use two distinct directories:

### `productions/<story-slug>/` — tracked and pushed to GitHub

Reproducible production source:

- Original narration text
- Beat-coverage document (story events → visual actions → timings)
- Character `.toon.json` documents
- Scene `.scene.json` documents
- Sequence `.sequence.json`
- One-off build script when needed
- Short production README explaining the output and structure

These files are part of the production project and **must be committed and pushed**.

### `output/<story-slug>/` — generated output, ignored by Git

- Final MP4
- Individual scene/clip MP4s where produced
- Preview frames
- Temporary rendering files

Do not put the only copy of the user's work in an ignored directory.

## Permanent Kilo behavior (explicit prohibitions)

Whenever the user submits story text, the entire production workflow runs automatically. The following are prohibited:

- **Silently omitting story beats.** Every meaningful event must have a visual action.
- **Shortening a story without permission.** The narration must be preserved in full.
- **Removing difficult actions merely because validation fails.** Redesign staging using documented native actions instead.
- **Replacing real character action with a static pose or camera movement.** Walking, lifting, carrying, turning, reacting must be actual animated body movement.
- **Claiming success when the actual MP4 was not rendered and verified.** Validation alone is not success; a complete MP4 must exist and pass ffprobe.
- **Adding TTS, voice, music, sound effects, subtitles, captions, or text overlays.** The video is silent; voiceover is recorded separately.
- **Inventing clip names, emotion names, view names, action types, or API fields.** Discover them from `toon describe`, `describeKit()`, and validation output.
- **Building custom rigs** when the official kit can produce the character.
- **Creating a custom renderer, framework, or engine.** The official `toon video` command is the only renderer.

## Delivery

The final MP4 must be delivered through GitHub Actions artifacts or a GitHub Release asset, not merely by reporting a local filesystem path. Reproducible production source lives under `productions/` and is committed and pushed.

## On this branch

Commit permanent repository changes (this `AGENTS.md`, README corrections, production source under `productions/`). Story-specific generated output under `output/` must not be committed. Do not merge PR #1 until all acceptance criteria pass.
