# AGENTS.md — animeStudio narration-to-animation workflow

## Purpose

This repository turns plain English narration into a complete animated MP4 using the official animeStudio engine (`@anime-studio/core`, `@anime-studio/kit`, `@anime-studio/director`, `@anime-studio/cli`) and the five official Agent Skills.

When the user supplies narration, **you** perform the entire creative production. You do not ask the user to write scripts, TypeScript, JSON, staging, character definitions, coordinates, camera instructions, or animation commands.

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

1. **Understand the narration** — story intent, beats, locations, characters, emotions, timing. Do not convert every narrator sentence into character dialogue.
2. **Write the visual plan** — beat sheet, scene list, shot plan (internal production material; not user-facing).
3. **Build the kit** — characters via `@anime-studio/kit` builders; sets via `animestudio-sets`; props, furniture, vehicles from the kit.
4. **Build Lines** — timed narration entries from the text (estimated word timings when no audio).
5. **Build Staging** — Director `Staging` (blocks, beats, cast, places as marks/people — never coordinates).
6. **Validate** — `check(staging, lines, kit)`, fix all errors, review warnings, run `strict: true` before rendering.
7. **Generate** — `direct(staging, lines, kit)` → `sequence` + `scenes`.
8. **Validate documents** — `toon validate` on every scene and the sequence.
9. **Debug** — `toon debug` on the sequence and scenes.
10. **Preview key frames** — `toon render` on 2–3 representative beats; fix staging/composition problems.
11. **Render** — `toon video <sequence-file> -o <output>.mp4` only (official renderer; no custom pipeline, no Remotion, no SVG→PNG→FFmpeg workaround).
12. **Verify** — `ffprobe` on the MP4 (H.264, 1280×720, 24 fps, duration, no audio stream).

## Where files go

All story-specific material lives under `output/<story-slug>/` (git-ignored):

- Narration text
- One-off authoring/build script (TypeScript, permitted when needed to build official documents)
- Character `.toon.json` documents
- Scene `.scene.json` documents
- Sequence `.sequence.json`
- Preview SVGs
- Final MP4 and any scene/clip MP4s

Never commit story-specific narration, character files, frames, or MP4s. The `output/` directory is git-ignored.

## Rules

- **No custom renderer, framework, or engine.** The official `toon video` command is the only renderer.
- **No TTS, voice, music, sound effects, subtitles, captions, or text overlays.** The final video is silent; voiceover is recorded separately.
- **No custom rigs** when the official kit can produce the character.
- **Never invent** clip names, emotion names, view names, action types, or API fields. Discover them from `toon describe`, `describeKit()`, and validation output.
- **Visual storytelling** — actual character acting and body movement, not static slides or text-heavy presentation.
- **Continuity** — consistent character design, screen direction, wardrobe, props, and location across blocks.

## On this branch

Commit only permanent repository changes (this `AGENTS.md` and any small README correction). Story-specific artifacts under `output/` must not be committed. Do not merge PR #1.
