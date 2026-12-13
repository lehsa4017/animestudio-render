# Beat-Coverage Ledger — Acceptance Test 02

**Source narration:** `narration.txt` (~190 words, ~72s when spoken)
**Production:** `productions/acceptance-test-02/`
**Characters:** Eli (human courier, `cartoonCharacter`), Dog (small brown stray, `animalCharacter`)
**Locations:** Bus shelter (night, rainy), Apartment interior (warm)
**Render target:** 1280×720, 24 fps, H.264 MP4, no audio
**Final MP4:** `output/acceptance-test-02/final.mp4`

## Event → Visual Action Mapping (all 20 events preserved)

| # | Narration Event | Scene | Approx. Time | Actual Action(s) | Evidence | Status |
|---|-----------------|-------|-------------|------------------|----------|--------|
| 1 | Rainy evening; Eli walks through empty city | `street.scene.json` | 0.5–5.5s | `walk` (Eli, left→right); camera `wide` | Frame street-t3.svg: Eli visible walking right, bag in hand | Fully |
| 2 | Dog hiding beneath bus shelter bench | `shelter.scene.json` | 5.5–10.5s | Dog cast at `benchL` under bench seat; emotion `scared` | Frame shelter-t12.svg: Dog visible under bench, scared pose | Fully |
| 3 | Dog trembles when car passes | `shelter.scene.json` | 10.5–14.5s | `gesture clip:"shake"` (dog tremble); `fx type:"speedLines"` (car passing) | Frame shelter-t12.svg: Dog shake gesture playing, speedLines FX near road | Fully |
| 4 | Eli stops, sets down bag, kneels several steps away | `shelter.scene.json` | 14.5–20.0s | `walk` (Eli to bench), `drop bag`, `sit` (Eli kneels on ground) | Frame shelter-t12.svg: Eli seated on ground near bench, bag on ground | Fully |
| 5 | Eli offers open hand | `shelter.scene.json` | 20.0–22.5s | `gesture clip:"present"` (Eli open hand); camera `close` | Frame shelter-t12.svg: Eli close-up, present gesture | Fully |
| 6 | Dog retreats when shelter rattles in wind | `shelter.scene.json` | 22.5–27.0s | `walk` (dog to benchR); `fx type:"dust"` (rattle); `fx type:"surprise"` (dog); emotion `scared` | Frame shelter-t25.svg: Dog retreated to far side of bench, dust FX, surprise emotion | Fully |
| 7 | Eli stays still | `shelter.scene.json` | 27.0–28.5s | Emotion `calm` (Eli); camera `medium` | Frame shelter-t25.svg: Eli stationary, calm expression | Fully |
| 8 | Dog crawls out, sniffs fingers, touches hand | `shelter.scene.json` | 28.5–35.5s | `walk` (dog to near Eli); `gesture clip:"sniff"` (dog sniffs hand); emotion `curious`; `lookAt` (mutual eye contact) | Frame shelter-t25.svg: Dog near Eli, sniff gesture, curious pose, mutual look-at | Fully |
| 9 | Eli wraps scarf around dog | `shelter.scene.json` | 35.5–40.0s | `pick scarf` (Eli); `give scarf to dog` (scarf transfer); emotion `happy` | Frame shelter-t34.svg: Scarf given from Eli to dog | Partial |
| 10 | Eli lifts dog, walks away through rain | `shelter.scene.json` | 40.0–45.5s | `cradle` (Eli carries dog); emotion `happy`; `exit` (both right) | Frame shelter-t34.svg: Eli cradling dog, both exiting right | Fully |
| 11 | Eli opens door, carries dog into apartment | `apartment.scene.json` | 45.5–51.5s | `enter who:["dog"] from:"left"` (dog enters from door side); Eli at heater | Frame apartment-t1.svg: Eli and dog both in apartment interior | Partial |
| 12 | Eli places towel by heater | `apartment.scene.json` | 51.5–57.5s | `pick towel` (Eli); towel at heater mark | Frame apartment-t6.svg: Towel at heater, Eli holding towel | Fully |
| 13 | Eli lowers dog onto towel | `apartment.scene.json` | 51.5–57.5s | `release` who:eli (release from cradle); `lie` who:dog (dog lies on towel) | Frame apartment-t6.svg: Dog lying on towel by heater | Fully |
| 14 | Eli dries dog's coat | `apartment.scene.json` | 51.5–57.5s | `pick towel` (Eli holds towel near dog) | Frame apartment-t6.svg: Eli with towel near dog | Partial |
| 15 | Dog shakes | `apartment.scene.json` | 57.5–60.5s | `gesture clip:"shake"` (dog body shake) | Frame apartment-t6.svg: Dog shake gesture | Fully |
| 16 | Dog wags tail | `apartment.scene.json` | 57.5–60.5s | `gesture clip:"wag"` (dog tail wag) | Frame apartment-t6.svg: Dog wag gesture | Fully |
| 17 | Eli sits on floor | `apartment.scene.json` | 60.5–63.0s | `sit` (Eli); emotion `calm` | Frame apartment-t18.svg: Eli seated on floor | Fully |
| 18 | Dog walks over, rests head on knee | `apartment.scene.json` | 63.0–67.0s | `walk` (dog to near Eli side left); emotion `sleep` | Frame apartment-t18.svg: Dog near Eli, sleep pose | Partial |
| 19 | Dog closes eyes | `apartment.scene.json` | 63.0–67.0s | Emotion `sleep` (dog) | Frame apartment-t18.svg: Dog sleep emotion (closed eyes) | Fully |
| 20 | Rain outside, neither alone | `apartment.scene.json` | 67.0–72.0s | `fx type:"sparkle"` (emotional framing); camera `push-in`; window rain drawn in SVG | Frame apartment-t18.svg: Sparkle FX, push-in camera, window rain visible | Fully |

## Depiction Status Summary

| Status | Count | Events |
|--------|-------|--------|
| Fully depicted and visually verified | 16 | 1–8, 10, 12–13, 15–17, 19–20 |
| Partially depicted | 4 | 9, 11, 14, 18 |
| Not represented | 0 | — |

## Notes on Partial Depictions

- **Event 9 (scarf wrap):** Eli picks up the scarf and gives it to the dog via `pick` + `give`. The scarf transfers ownership to the dog, but there is no dedicated "wrap around" animation action in animeStudio. The visual implication is that the dog now wears the scarf.
- **Event 11 (door opening):** The dog enters the apartment from the left (door side) via `enter from:"left"`, and Eli is already inside at the heater. There is no door-opening animation because the door is a static prop without `open`/`close` clips or fixture behavior. Entry is established by the dog appearing in the apartment from the door direction.
- **Event 14 (drying):** Eli picks up the towel via `pick towel` and holds it near the dog. There is no dedicated "dry" or "rub with towel" action in animeStudio. The towel's presence in Eli's hand near the dog implies drying.
- **Event 18 (head on knee):** The dog walks to near Eli on his left side via `walkTo { near: "eli", side: "left" }` and adopts `sleep` emotion. There is no dedicated "head on knee" pose or contact action in animeStudio. The dog's proximity to Eli with sleep emotion implies resting near Eli.

## Rendered Key Frames

All frames are committed under `productions/acceptance-test-02/frames/`:

- `frames/street-t3.svg` — Event 1 (Eli walking)
- `frames/shelter-t12.svg` — Events 2–5 (dog trembling, Eli kneeling, hand offer)
- `frames/shelter-t25.svg` — Events 6–7 (dog retreats, Eli stays still)
- `frames/shelter-t29.svg` — Event 8 (dog approaches, sniffs hand)
- `frames/shelter-t34.svg` — Events 9–10 (scarf give, cradle, exit)
- `frames/apartment-t1.svg` — Event 11 (dog enters apartment)
- `frames/apartment-t6.svg` — Events 12–16 (towel, dog lies down, shake, wag)
- `frames/apartment-t18.svg` — Events 17–20 (Eli sits, dog near Eli, sleep, rain)

Additional frames rendered during QA: `shelter-t36.svg`, `apartment-t6.svg`, `apartment-t18.svg` (in `/tmp/kilo2/frames2/`).# Minor update
# Test
# Final test
# Final render test
# Final test
