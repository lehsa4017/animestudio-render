# AGENTS.md — animeStudio narration-to-animation production system

## Purpose

This repository turns plain English narration into a complete animated MP4 using the official animeStudio engine (`@anime-studio/core`, `@anime-studio/kit`, `@anime-studio/director`, `@anime-studio/cli`) and the five official animeStudio Skills.

When the user supplies narration, **the coding agent** performs the entire creative production. The agent does not ask the user to write scripts, TypeScript, JSON, staging, character definitions, coordinates, camera instructions, or animation commands. The user supplies plain English story text. The agent performs the work using animeStudio's established production methodology.

## Core Principle

**animeStudio is the animation engine and production foundation.** The agent must apply animeStudio's established Skills, documented APIs, implemented capabilities, conventions, examples, and supported workflows. The agent must not invent an independent animation-production methodology, replace animeStudio's workflow with a custom framework, or pretend unsupported actions or capabilities exist.

## Repository Structure

| Path | Purpose |
|---|---|
| `productions/<slug>/` | Production source (tracked, committed, pushed) |
| `output/<slug>/` | Rendered output (gitignored) |
| `.kilo/skills/` | Official animeStudio Skills (KiloCode location) |
| `.agents/skills/` | Same official Skills, accessible via symlinks (agent-neutral location) |
| `.github/workflows/render.yml` | GitHub Actions rendering workflow |
| `package.json` | Project dependencies (@anime-studio/* at 0.6.2) |
| `AGENTS.md` | This file — canonical project instructions |

## Production Directory Contents

Each production under `productions/<slug>/` must contain:

- `narration.txt` — original English narration text
- `characters/*.toon.json` — character rigs (built with `@anime-studio/kit`)
- `*.scene.json` — scene documents (`format: "toon-scene"`)
- `sequence.sequence.json` — sequence document (`format: "toon-sequence"`)
- `build.ts` (optional) — TypeScript build script using `@anime-studio/director`
- `BEAT-LEDGER.md` — honest event → visual action mapping
- `PRODUCTION-README.md` — production notes and structure explanation
- `frames/*.svg` (optional) — QA key frame renders
- `frames/*.png` (optional) — QA key frame renders

Generated output (MP4s, preview frames, temporary files) goes under `output/<slug>/` and is gitignored.

## The Five Official Skills (Required)

All five are installed in `.kilo/skills/` and accessible via `.agents/skills/`:

| Skill | Location | Covers |
|---|---|---|
| `animestudio` | `.agents/skills/animestudio/` | Pipeline: character → scene → frame → video; `toon validate`/`describe`/`debug`/`render`/`video` |
| `animestudio-characters` | `.agents/skills/animestudio-characters/` | `cartoonCharacter()`, `animalCharacter()`, `humanCharacter()`; rig controls, clips, emotions, views, anchors |
| `animestudio-sets` | `.agents/skills/animestudio-sets/` | SVG layers, parallax, ground, props, lighting, camera, FX |
| `animestudio-script` | `.agents/skills/animestudio-script/` | Narration → visual plan → scenes/shots → Director staging |
| `animestudio-animation` | `.agents/skills/animestudio-animation/` | Clips, walks/runs (`walkTo`), gestures, emotions, prop holding, timing |

Before authoring any character, set, or staging, read the relevant Skill's `references/` files (`writing-for-animation.md`, `director.md`, `shots-and-editing.md`, `clips.md`, `locomotion.md`, `scene-fields.md`, `lighting-camera.md`, `fx.md`).

## Permanent Production Workflow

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
11. **Preview key frames** — `toon render` on representative beats; fix staging/composition problems.
12. **Render** — `toon video <sequence-file> -o <output>.mp4` only (official renderer; no custom pipeline, no Remotion, no SVG→PNG→FFmpeg workaround).
13. **Verify** — `ffprobe` on the MP4 (H.264, 1280×720, 24 fps, duration, no audio stream).
14. **Deliver** — push production source and deliver MP4 through GitHub Actions artifact.

## Prohibitions

The following are prohibited whenever story text is supplied:

- **Silently omitting story beats.** Every meaningful event must have a visual action.
- **Shortening a story without permission.** The narration must be preserved in full.
- **Removing difficult actions merely because validation fails.** Redesign staging using documented native actions instead.
- **Replacing real character action with a static pose or camera movement.** Walking, lifting, carrying, turning, reacting must be actual animated body movement.
- **Claiming success when the actual MP4 was not rendered and verified.** Validation alone is not success; a complete MP4 must exist and pass ffprobe.
- **Adding TTS, voice, music, sound effects, subtitles, captions, or text overlays.** The video is silent; voiceover is recorded separately.
- **Inventing clip names, emotion names, view names, action types, or API fields.** Discover them from `toon describe`, `describeKit()`, and validation output.
- **Building custom rigs** when the official kit can produce the character.
- **Creating a custom renderer, framework, or engine.** The official `toon video` command is the only renderer.

## GitHub Actions Rendering

The workflow at `.github/workflows/render.yml` supports:

1. **Push-based rendering** — when any render-relevant file under `productions/<slug>/` changes (narration, build script, characters, scenes, sequence, props, etc.), the workflow detects which production(s) are affected and renders them. If exactly one eligible production changed, it renders it. If zero changed, the workflow succeeds but skips rendering. If multiple changed, each is rendered independently.
2. **Manual dispatch** — `workflow_dispatch` with a required `sequence` input path (must be under `productions/<slug>/sequence.sequence.json`).

The workflow:
1. Checks out the selected commit with full git history.
2. Installs Node.js 22 and npm dependencies.
3. Installs FFmpeg and ffprobe.
4. Discovers affected productions via `.github/scripts/discover-productions.cjs`.
5. Validates each sequence with `toon validate`.
6. Renders each with `toon video`.
7. Verifies each MP4 with ffprobe (H.264, 1280×720, 24fps, no audio, valid duration, non-empty file).
8. Uploads artifacts: MP4, FFprobe JSON, FFprobe text, validation report, beat ledger, QA frames — all production-specific names, 30-day retention.

## Known Engine Limitations

The following animeStudio capabilities are NOT available in the current version and are honestly documented in the beat ledger:

- **No "wrap" action:** Scarf wrapping (Eli wrapping scarf around dog) cannot be animated; `give` transfers ownership only.
- **No door-opening action:** Door is a static prop without `open`/`close` clips; door entry is shown by dog entering from door side.
- **No "kneel" pose:** Eli uses `sit` instead of a dedicated kneeling pose.
- **No "dry" action:** Eli holds towel near dog; no dedicated drying/rubbing animation.
- **No "head on knee" pose:** Dog approaches Eli and sleeps nearby; no head-on-knee contact pose.
- **No animated rain:** `particles rain` crashes resvg with rigged characters; drawn SVG streaks are used instead (static).

## Agent Independence

This repository is agent-independent:

- Root `AGENTS.md` contains the complete production contract.
- Official Skills are accessible at both `.kilo/skills/` (KiloCode) and `.agents/skills/` (symlinks, agent-neutral).
- No KiloCode-specific, provider-specific, or model-specific assumptions are hardcoded.
- A compatible coding agent (KiloCode, OpenCode, Cline, Claude Code, or another) can read `AGENTS.md`, load the official Skills, receive narration, and execute the complete production process.

## Creating a New Production

1. Choose a production slug (short kebab-case name, e.g. `my-story`).
2. Create `productions/<slug>/` with `narration.txt`.
3. Write a `build.ts` using `@anime-studio/director` (Kit + Lines + Staging → check → direct).
4. Run `npx tsx build.ts` to generate characters, scenes, and sequence.
5. Run `toon validate` on all documents; fix errors.
6. Render key frames with `toon render` and inspect them visually.
7. Update `BEAT-LEDGER.md` with honest depiction status for every event.
8. Commit and push `productions/<slug>/` — GitHub Actions will render automatically.

## Supported Commands

| Command | Purpose |
|---|---|
| `npx tsx productions/<slug>/build.ts` | Build production documents (Kit + Lines + Staging → direct) |
| `npx @anime-studio/cli validate <file>...` | Validate scene/sequence/character documents |
| `npx @anime-studio/cli describe <file.toon.json>` | List character controls, clips, anchors, channels |
| `npx @anime-studio/cli debug <file.scene.json\|sequence.json>` | Frame-by-frame diagnostic checks |
| `npx @anime-studio/cli render <file.scene.json> --time T -o frame.svg` | Render a single frame |
| `npx @anime-studio/cli video <file.sequence.json> -o out.mp4` | Render full MP4 (official renderer) |
| `ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,r_frame_rate -show_entries format=duration <file.mp4>` | Verify MP4 properties |

## Repository Rules

- Work only on `kilo/animestudio-foundation`.
- Do not create another branch.
- Do not merge PR #1 until all acceptance criteria pass.
- Do not force-push or rewrite published history.
- Commit and push coherent changes to the existing branch.
- Verify local and remote synchronization after every push.
- Keep PR #1 open.