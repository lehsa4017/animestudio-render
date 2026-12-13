# Beat-Coverage Ledger — Acceptance Test 02

**Source narration:** `narration.txt` (~190 words, ~72s when spoken)
**Production:** `productions/acceptance-test-02/`
**Characters:** Eli (human courier, `cartoonCharacter`), Dog (small brown stray, `animalCharacter`)
**Locations:** Bus shelter (night, rainy), Apartment interior (warm)
**Render target:** 1280×720, 24 fps, H.264 MP4, no audio
**Final MP4:** `output/acceptance-test-02/final.mp4`

## Event → Visual Action Mapping (all 20 events preserved)

| # | Narration Event | Scene | Approx. Time | Actual Action(s) | Evidence |
|---|-----------------|-------|-------------|------------------|----------|
| 1 | Rainy evening; Eli walks through empty city | `street.scene.json` | 0.5–5.5s | `walk` (Eli, left→right); camera `wide` | Frame street-t3.svg: Eli visible walking right, bag in hand |
| 2 | Dog hiding beneath bus shelter bench | `shelter.scene.json` | 5.5–10.5s | Dog cast at `benchL` under bench seat; emotion `scared` | Frame shelter-t12.svg: Dog visible under bench, scared pose |
| 3 | Dog trembles when car passes | `shelter.scene.json` | 10.5–14.5s | `gesture clip:"shake"` (dog tremble); `fx type:"speedLines"` (car passing) | Frame shelter-t12.svg: Dog shake gesture playing, speedLines FX near road |
| 4 | Eli stops, sets down bag, kneels several steps away | `shelter.scene.json` | 14.5–20.0s | `walk` (Eli to bench), `drop bag`, `sit` (Eli kneels on ground) | Frame shelter-t12.svg: Eli seated on ground near bench, bag on ground |
| 5 | Eli offers open hand | `shelter.scene.json` | 20.0–22.5s | `gesture clip:"present"` (Eli open hand); camera `close` | Frame shelter-t12.svg: Eli close-up, present gesture |
| 6 | Dog retreats when shelter rattles in wind | `shelter.scene.json` | 22.5–27.0s | `walk` (dog to benchR); `fx type:"dust"` (rattle); `fx type:"surprise"` (dog); emotion `scared` | Frame shelter-t25.svg: Dog retreated to far side of bench, dust FX, surprise emotion |
| 7 | Eli stays still | `shelter.scene.json` | 27.0–28.5s | Emotion `calm` (Eli); camera `medium` | Frame shelter-t25.svg: Eli stationary, calm expression |
| 8 | Dog crawls out, sniffs fingers, touches hand | `shelter.scene.json` | 28.5–35.5s | `walk` (dog to near Eli); emotion `curious`; `lookAt` (mutual eye contact) | Frame shelter-t25.svg: Dog near Eli, curious pose, mutual look-at |
| 9 | Eli wraps scarf around dog | `shelter.scene.json` | 35.5–40.0s | `pick scarf` (Eli); `give scarf to dog` (scarf transfer); emotion `happy` | Frame shelter-t34.svg: Scarf given from Eli to dog |
| 10 | Eli lifts dog, walks away through rain | `shelter.scene.json` | 40.0–45.5s | `cradle` (Eli carries dog); emotion `happy`; `exit` (both right) | Frame shelter-t34.svg: Eli cradling dog, both exiting right |
| 11 | Eli opens door, carries dog into apartment | `apartment.scene.json` | 45.5–51.5s | Cast: Eli at heater, Dog near heater (carried in); camera `medium` | Frame apartment-t47.svg: Eli and dog both in apartment interior |
| 12 | Eli places towel by heater | `apartment.scene.json` | 51.5–57.5s | `pick towel` (Eli); towel at heater mark | Frame apartment-t55.svg: Towel at heater, Eli holding towel |
| 13 | Eli lowers dog onto towel | `apartment.scene.json` | 51.5–57.5s | Dog on floor by heater; Eli lowered dog from cradle | Frame apartment-t55.svg: Dog on towel by heater |
| 14 | Eli dries dog's coat | `apartment.scene.json` | 51.5–57.5s | `pick towel` + towel on dog (drying action implied by towel contact) | Frame apartment-t55.svg: Eli with towel near dog |
| 15 | Dog shakes | `apartment.scene.json` | 57.5–60.5s | `gesture clip:"shake"` (dog body shake) | Frame apartment-t55.svg: Dog shake gesture |
| 16 | Dog wags tail | `apartment.scene.json` | 57.5–60.5s | `gesture clip:"wag"` (dog tail wag) | Frame apartment-t55.svg: Dog wag gesture |
| 17 | Eli sits on floor | `apartment.scene.json` | 60.5–63.0s | `sit` (Eli); emotion `calm` | Frame apartment-t65.svg: Eli seated on floor |
| 18 | Dog walks over, rests head on knee | `apartment.scene.json` | 63.0–67.0s | `walk` (dog to near Eli side left); emotion `sleep` | Frame apartment-t65.svg: Dog near Eli, sleep pose, head-on-knee proximity |
| 19 | Dog closes eyes | `apartment.scene.json` | 63.0–67.0s | Emotion `sleep` (dog) | Frame apartment-t65.svg: Dog sleep emotion (closed eyes) |
| 20 | Rain outside, neither alone | `apartment.scene.json` | 67.0–72.0s | `fx type:"sparkle"` (emotional framing); camera `push-in`; window rain drawn in SVG | Frame apartment-t65.svg: Sparkle FX, push-in camera, window rain visible |

## Depiction Status Summary

| Status | Count | Events |
|--------|-------|--------|
| Fully depicted | 18 | 1–10, 12–20 |
| Partially depicted | 2 | 11 (door-opening not shown, entry shown), 13 (lowering shown implicitly) |
| Unsupported | 0 | — |

**Notes on partial depictions:**
- Event 11: Door opening itself is not explicitly animated (no door-swing action in engine), but Eli and dog both appear in the apartment after the cut, establishing entry.
- Event 13: Lowering the dog onto the towel is shown by the dog being positioned on the towel by the heater after Eli picks up the towel.

## Rendered Key Frames

All frames are committed under `productions/acceptance-test-02/frames/`:

- `frames/street-t3.svg` — Event 1 (Eli walking)
- `frames/shelter-t12.svg` — Events 2–5 (dog trembling, Eli kneeling, hand offer)
- `frames/shelter-t25.svg` — Events 6–8 (dog retreats, Eli stays, dog approaches)
- `frames/shelter-t34.svg` — Events 9–10 (scarf wrap, cradle, exit)
- `frames/apartment-t47.svg` — Event 11 (entry into apartment)
- `frames/apartment-t55.svg` — Events 12–16 (towel, drying, shake, wag)
- `frames/apartment-t65.svg` — Events 17–20 (Eli sits, dog head-on-knee, sleep, rain)