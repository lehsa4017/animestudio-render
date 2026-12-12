# animestudio-render

A clean, minimal animeStudio production workspace.

English narration text → AI agent performs the creative production work using the official animeStudio Agent Skills → official animeStudio packages create the production documents → official animeStudio CLI renders the final MP4.

The AI agent does the creative and technical work. The user supplies plain English narration and never writes code, TypeScript, scene JSON, animation scripts, character rigs, camera coordinates, or staging documents.

## What animeStudio is

animeStudio is a deterministic 2D / 2.5D cartoon animation engine written in TypeScript. Every frame is a pure function of its document and time:

```
pose = f(document, time)
```

It ships as npm packages under the `@anime-studio` scope, plus the `toon` command line. The engine turns structured staging, timed lines, and a production kit into scene documents (`.scene.json`) and a sequence document (`.sequence.json`), which the CLI rasterizes with resvg and encodes to MP4 with ffmpeg — no browser required.

## What each of the five official Skills does

The official Agent Skills teach the AI agent how to use the engine correctly. They are installed in `.kilo/skills/` (see **Setup** below).

| Skill | Purpose |
|---|---|
| `animestudio` | Start here. Install, the character → scene → frame → video pipeline, validating and debugging documents with the `toon` CLI, rendering a still or an MP4. |
| `animestudio-characters` | Design and build characters: `cartoonCharacter(look)` / `humanCharacter(look)` from a short look, animals, birds, monsters, talking objects, SVG/PSD/ORA import, turnaround sheets. |
| `animestudio-sets` | Build sets: background layers with parallax and depth, the ground actors stand on, props, lighting, camera work, cartoon effects, scene composition. |
| `animestudio-script` | Turn a story or narration into scenes, shots, dialogue and lip sync — hand-written scenes for shorts/gags, or a director staging for whole episodes. |
| `animestudio-animation` | Make characters act: clips, idle, views and turns, walks and runs (`walkTo`), gestures, emotions and look-ats, falls and getUp, holding and carrying props, cartoon timing. |

Each Skill directory under `.kilo/skills/` contains its `SKILL.md`, its `references/`, and its `examples/`.

## What the official Director does

`@anime-studio/director` turns a **staging** (what happens), **timed lines** (the soundtrack), and a **kit** (characters, sets, props) into a `toon-sequence` with one continuous scene per block — plus overlays and music — via:

```ts
import { check, describeKit, direct } from "@anime-studio/director";

const issues = check(staging, lines, kit);
const { sequence, scenes, overlays, music } = direct(staging, lines, kit);
const catalogue = describeKit(kit);
```

The Director does **not** interpret arbitrary narration by itself. The AI agent reads the narration, builds the kit from characters/sets/props, builds `Lines` from the narration (using estimated word timings when no audio exists), builds the `Staging`, runs `check()` before `direct()`, fixes errors and reviews warnings, and preserves scene, cast, prop and location continuity. For a small one-shot, short gag, title card or special insert, the script Skill may recommend hand-authored scenes instead — follow that guidance rather than forcing everything through the Director.

## What the AI agent is responsible for

1. Read the user's English narration and understand story intent, beats, scene/location structure, visual events, character requirements, shot and camera direction, and narration timing.
2. Use `animestudio-script` to turn the narration into a visual plan.
3. Build characters with `animestudio-characters` and `@anime-studio/kit` (`cartoonCharacter` or `humanCharacter` for the chosen style; `animalCharacter`, `birdCharacter`, `blobCharacter`, `livingPropCharacter` for non-humans).
4. Build sets with `animestudio-sets` (locations, layers, ground, props, lighting, camera framing).
5. Animate with `animestudio-animation` (clips, walks, runs, gestures, emotions, prop interactions).
6. For longer or multi-scene productions, stage with `@anime-studio/director`: build the `Kit`, the `Lines` from narration, and the `Staging`; run `check()` then `direct()`; generate the official scene and sequence documents.
7. Use `toon describe` and `describeKit()` to discover the real available clips, emotions, views, anchors, and actions — never invent names.

## How the user supplies English narration

The user supplies English narration as either:

- Text pasted into the Kilo conversation, or
- A narration text file placed in the workspace.

The narration remains narration. The agent does not convert every narrator sentence into character dialogue. When only text is provided, the agent uses the documented Director line model with estimated word timings (~0.12 s + 0.045 s per letter, a pause after punctuation). There is no real voice audio and no speech alignment unless the user later supplies recorded narration.

## How the agent turns narration into a production plan and staging

1. **Understand**: story intent, central message, logline, narrative beats, scene and location structure.
2. **Plan**: visual events and actions, character requirements, shot and camera direction, narration timing.
3. **Build the kit**: characters via `cartoonCharacter()`/`humanCharacter()`/`animalCharacter()` etc., sets via `animestudio-sets`, props via the kit.
4. **Build lines**: timed `Line` entries from the narration (estimated word timings when no audio).
5. **Build staging**: `Staging` in the Director's documented format (blocks, beats, cast, places as marks or people — never coordinates).
6. **Validate**: `check(staging, lines, kit)`, fix errors, review warnings, run strict checks before rendering.
7. **Generate**: `direct(staging, lines, kit)` → scenes and a sequence.

## How characters, sets, actions, and scenes are produced using the official Skills

- **Characters** (`animestudio-characters`): built from a short look with `cartoonCharacter(look)` (default TV-cartoon style) or `cartoonCharacter(look, { style: "anime" })` / `humanCharacter(look)` (anime style). Controls (`view`, `emotion`, mouth/viseme), clips (`idle`, `walk`, `run`, `wave`, …), views (`front`, `half`, `q24`, `profile`, `q50`, `q64`, `q77`, `side`, `q112`, `away`, `q158`, `back`) and anchors (`head`, `face`, `hand`, `handB`, …) come from the rig — never invented. Use `toon describe` to confirm real names.
- **Sets** (`animestudio-sets`): SVG layers with parallax and depth, the floor line, ground surfaces, props, lighting (ambient + point/directional key light), camera framing and movement, FX.
- **Actions** (`animestudio-animation`): scene-script actions (`play`, `walkTo`, `pose`, `lookAt`, `say`, `fall`, `getUp`, `grab`, `release`, `camera`, `fx`, …) for a shot; Director beats (`walk`, `run`, `enter`, `exit`, `sit`, `lie`, `sleep`, `getUp`, `fall`, `hit`, `hide`, `peek`, `hug`, `highFive`, `carry`, `hold`/`release`, `pick`, `drop`, `throw`, `vehicle`, `fixture`, `light`, `sound`, …) for whole episodes.
- **Scenes** (`*.scene.json`): actors, props, layers, lighting, camera, and a timed `script` of actions; produced by hand for shorts/gags or by the Director for episodes.

## How the official Director creates scenes and a sequence

`direct(staging, lines, kit)` returns `{ sequence, scenes, overlays, music }`:

- One continuous scene per block, keyed by block id.
- `sequence.shots` start each block on its first line and carry the block's transitions (`cut`, `crossfade`, `fade`, `iris`, `wipe`, `flash`).
- `overlays` are the `texts` placed on screen rows while their line plays.
- `music` is the ducked bed with a volume envelope.
- For the CLI, each scene's `characters` map is rewritten to relative paths (`.toon.json` files) and written alongside the sequence (`*.sequence.json`).

## How the CLI validates and renders the final MP4

Use the local official `toon` CLI (`./node_modules/.bin/toon`):

```bash
# 1. Validate scene and sequence documents
./node_modules/.bin/toon validate <production-documents>

# 2. Render the sequence to MP4 (browserless: resvg + ffmpeg, audio mixed)
./node_modules/.bin/toon video <sequence-file> -o <output-file>.mp4
```

`toon video` renders frames in parallel worker threads with resvg, streams them in order into ffmpeg, and mixes the scene's audio (fades, loops, music ducked under speech). ffmpeg must be installed on the machine.

## How recorded voiceover audio can be incorporated later

If the user supplies recorded narration audio in a later production, use its real timings and the officially documented lip-sync/audio workflow:

- Give each line its voice via `Line.audio` / `Line.volume` so `toon video` renders the whole mix.
- Generate lip-sync cues with `toon lipsync line.wav --text "…" -o line.cues.json` (Rhubarb if installed; otherwise alignment/amplitude fallback).
- Music beds go in `staging.music` with `embed: true` so every block plays the looping bed and it ducks under the lines.

## Text-only narration does not provide a voice track

Text-only narration does **not** itself provide a voice track. No TTS is installed, no speech-generation dependency is present, and no external text-to-video provider is used. Lip sync from text alone is rough (visemes spread over the line's duration); real voice timing requires recorded audio.

## Kilo session reload required after installing the Skills

The official `toon skills install` installer explicitly tells the user to restart the agent or start a new session after installation. The Skills are installed as files under `.kilo/skills/`, but the current Kilo session has **not** loaded them. The next Kilo session must be started fresh (or reloaded) to discover them.

## Packages

Exact pinned versions (all `0.6.2`, a coherent stable release):

- `@anime-studio/core` — formats, validation, rigs, scenes, camera, lighting, FX, SVG output
- `@anime-studio/kit` — `cartoonCharacter`, `humanCharacter`, `animalCharacter`, and the ready-made character kit
- `@anime-studio/director` — `check`, `direct`, `describeKit` for whole-episode staging
- `@anime-studio/cli` — the local `toon` CLI (validate, describe, render, video); supplies `@anime-studio/rigid` transitively for rigid-body baking
- `tsx` (dev dependency) — runs the official Director examples and TypeScript staging scripts

`npm ci` must work from a clean checkout; `package-lock.json` is committed.

## Repository contents

- `README.md` — this file: the real narration-to-production workflow
- `package.json` / `package-lock.json` — pinned official animeStudio packages + `tsx`
- `.gitignore` — ignores `node_modules/`, rendered media (`output/`, `*.mp4`, …), env and logs
- `.kilo/skills/` — the five official animeStudio Agent Skills (`animestudio`, `animestudio-characters`, `animestudio-sets`, `animestudio-script`, `animestudio-animation`) with their `SKILL.md`, `references/`, and `examples/`
- `.github/workflows/render.yml` — reusable manual GitHub Actions rendering workflow (workflow_dispatch only; not run during setup)

## What this repository intentionally does NOT contain

- No sample characters, sets, narration, story files, scenes, sequences, or demo assets
- No custom animation engine, custom story parser, or alternative Director
- No custom production framework or TypeScript helper wrappers
- No TTS service, voice-generation dependency, paid API, or LLM integration
- No web app, dashboard, or GUI
- No Remotion (not a documented production requirement yet)
- No rendered media (no MP4, PNG frames, contact sheets)

## Persistent operating instructions

`AGENTS.md` is the root operating instruction for this repository. It defines the narration-to-MP4 workflow that the AI agent follows whenever the user supplies plain English narration. Read it first.

## Setup

```bash
# Fresh clone
npm ci

# Verify the CLI works
./node_modules/.bin/toon --help

# List and install the official Skills (one time; then reload Kilo)
./node_modules/.bin/toon skills list
./node_modules/.bin/toon skills install --dir .kilo/skills
# Then: start a new Kilo session or reload to discover the Skills
```
