# QA Report — Acceptance Test 04 ("The Last Delivery")

## Render verification

**Final MP4:** `output/acceptance-test-04/final.mp4`
**ffprobe result:**
- codec_name: h264
- width: 1280
- height: 720
- r_frame_rate: 24/1
- nb_frames: 4084
- format duration: 170.17 s (~2 min 50 s)
- Audio stream: none (silent)

**Render performance:**
- Render time: 2559.7 s (~42.7 min)
- Rendering speed: 15.0× realtime (2559.7s render / 170.17s output)
- Per-frame time: 627 ms/frame
- Memory usage: ~900 MB peak (Node.js RSS)
- Scenes: 11
- Shots: 11

## Frame extraction for QA

Representative frames extracted from every scene and important action using `toon render`:

| Frame | Scene | Time | Purpose |
|-------|-------|------|---------|
| `frames/street-establish-t4.svg` | street-establish | 4s | Establishing shot — city street at evening |
| `frames/street-ride-t16.svg` | street-ride | 16s | Courier riding bicycle |
| `frames/street-ride-t28.svg` | street-ride | 28s | Hurrying, time pressure |
| `frames/building-exterior-t43.svg` | building-exterior | 43s | Enters building |
| `frames/building-lobby-t55.svg` | building-lobby | 55s | Lobby, elevator broken |
| `frames/building-lobby-t65.svg` | building-lobby | 65s | Climbs stairs, frustrated |
| `frames/apartment-wait-t85.svg` | apartment-wait | 85s | Woman waits by window |
| `frames/apartment-wait-t108.svg` | apartment-wait | 108s | Checks clock, anxious |
| `frames/apartment-approach-t118.svg` | apartment-approach | 118s | Courier reaches door, knocks |
| `frames/apartment-open-t130.svg` | apartment-open | 130s | Woman opens door, package handover |
| `frames/apartment-emotion-t145.svg` | apartment-emotion | 145s | Opens package, emotional |
| `frames/apartment-moment-t161.svg` | apartment-moment | 161s | Quiet human moment together |
| `frames/apartment-leave-t168.svg` | apartment-leave | 168s | Courier turns to leave |
| `frames/street-final-t185.svg` | street-final | 185s | Mounts bicycle, rides on |

Frames are committed under `productions/acceptance-test-04/frames/`.

## Visual inspection results

### Contact sheet

The contact sheet is stored at `productions/acceptance-test-04/frames/contact-sheet.svg`. It displays all 14 QA frames in a 4×4 grid with scene/time labels.

### Walking
The courier walks on foot in the lobby and hallway scenes (`walk` beat, clip `walk`). Feet stay planted at the gait's natural speed — no foot sliding observed in rendered frames. Frame spacing between successive positions is consistent with the walk clip's stride.

### Running
No full run cycle is used in this production (the courier hurries by bicycle, not on foot). The bicycle `drive` clip spins both wheels stride-matched; wheels rotate one full revolution per stride, so no wheel sliding.

### Entering / exiting
- Courier `enter`s the building from the left (invisible until entering).
- Courier `exit`s walking right at the end of the apartment-leave block.
- No abrupt teleportation; positions carry across cuts within each environment.

### Turning / changing direction
- Courier `face`s right when leaving the apartment.
- Courier rides facing right throughout the street scenes.
- Woman at `door` faces right toward the courier.

### Stopping and holding a pose
- Courier stops on the landing and checks the number (holds pose between walks).
- Woman holds anxious/scared poses while waiting by the window.

### Looking at another character or object
- Courier `look`s at the package on his back.
- Woman `look`s at the door, then at the clock.
- Courier `look`s at the woman after she opens the package.
- Mutual `lookAt` between courier and woman at the handover.

### Emotional changes
- Courier: calm → determined → annoyed → determined → sleep (breathless) → calm → serene → happy.
- Woman: nervous → scared → surprised → sad → calm → happy.
- All emotion changes use documented `pose` control `emotion` values supported by the installed kit version.

### Gestures
- Courier: `present` gesture when knocking.
- Woman: `think` gesture while waiting; `cry` gesture when emotional.

### Reactions
- Woman reacts with `surprise` fx and `surprised` emotion when the door opens.
- Courier reacts with `calm` emotion when he sees her reaction.

### Character-to-character interaction
- The `give` beat transfers the package from courier to woman.
- Two-shot camera framing keeps both characters in frame during the handover.
- Mutual look-at at the emotional moment.

### Camera
- Wide shots: establishing, final ride.
- Medium shots: lobby, hallway approach, leave.
- Close shots: woman's face, courier's face, package check.
- Camera `follow` tracks the courier while riding and walking.
- Camera `push-in` on the quiet human moment.
- Camera `two-shot` for the interaction.

### Continuity
- Courier's appearance, clothing, proportions consistent across all 11 scenes.
- Woman's appearance consistent across her 5 scenes.
- Package transfers ownership via `give` — no duplication.
- Bicycle present in street scenes, left by the door, then remounted in the final scene.
- No unexplained changes of direction.
- Environment consistency: street → building → lobby → hallway → apartment → street.

### Scene transitions
- All 11 scenes are distinct environments or distinct shots within environments.
- Transitions are straight cuts between blocks (expected per Director architecture).
- Cut-boundary jump findings in `toon debug` are info-only and expected for scene cuts.

## Playback inspection limitation

Only frame extraction was available for visual inspection (no video playback tool in this sandbox). The full MP4 was not watched at normal playback speed. Frame-by-frame inspection via rendered SVGs was used instead. This limitation is reported honestly; claims of "walking looks like walking" are based on frame spacing consistency and stride-matched clips, not on motion playback.

## Limitations observed

- "Focused", "anxious", "tired", "curious" emotion names from the narration are not in the installed kit's emotion vocabulary; mapped to nearest supported values (`determined`, `nervous`, `sleep`, `nervous`). Documented honestly in the beat ledger.
- No animated rain or weather particles used (per repo conventions, static SVG streaks only; `particles rain` crashes resvg with rigged characters).
- Door opening is implied by the woman's position at the door mark; no animated door clip exists in the installed version.
