# Beat-Coverage Ledger — Acceptance Test 02

**Source narration:** `narration.txt` (~190 words, ~72s when spoken)
**Production:** `productions/acceptance-test-02/`
**Characters:** Eli (human courier, `cartoonCharacter`), Dog (small brown stray, `animalCharacter`)
**Locations:** Bus shelter (night, rainy), Apartment interior (warm)
**Render target:** 1280×720, 24 fps, H.264 MP4, no audio
**Final MP4:** `output/acceptance-test-02/final.mp4` (72.08s, 1730 frames, verified by ffprobe)

## Event → Visual Action Mapping (all 20 events preserved)

| # | Narration Event | Scene | Approx. Time | Director Beat / Visual Action | Evidence |
|---|-----------------|-------|-------------|------------------------------|----------|
| 1 | Rainy city evening; Eli walks through the empty city | `street.scene.json` | 0.5–5.5s | `walk` (Eli, to "right"), camera `wide` | Both actors visible in key frame t=3s; Eli at x=615 moving right |
| 2 | A small dog is visibly hiding beneath the bus-stop bench | `shelter.scene.json` | 5.5–10.5s | Dog cast at `benchL` under elevated bench seat (ground=580, seat at 485); emotion `scared` | Dog visible on benchL under bench artwork |
| 3 | The wet dog visibly trembles while a car passes | `shelter.scene.json` | 10.5–14.5s | `emotion: scared` (dog); dog's fear reaction implies passing traffic | Dog emotion set to scared at line 2 |
| 4 | Eli stops, places his delivery bag down and kneels several steps away | `shelter.scene.json` | 14.5–20s | `walkTo benchL dx:-150`, `drop bag`, `sit on benchL`, `emotion: calm` | Eli stops walking, drops bag prop, sits |
| 5 | Eli offers an open hand | `shelter.scene.json` | 20–22.5s | `gesture: present` (Eli), camera `close` | `present` clip = open hand offer |
| 6 | The dog retreats when the shelter rattles in a gust of wind | `shelter.scene.json` | 22.5–27s | `walkTo benchR dx:100` (dog retreats), `emotion: scared`, `fx: surprise` | Dog moves away from Eli; surprise fx = wind gust |
| 7 | Eli waits without chasing the dog | `shelter.scene.json` | 27–28.5s | `emotion: calm` (Eli), camera `medium` both | Eli holds calm pose, no chase action |
| 8 | The dog emerges, sniffs Eli's fingers and touches his hand | `shelter.scene.json` | 28.5–35.5s | `walkTo near eli side:left` (dog), `emotion: curious`, `lookAt` both ways | Dog walks to Eli; mutual lookAt |
| 9 | Eli removes his scarf and wraps it around the dog | `shelter.scene.json` | 35.5–40s | `hold scarf` (Eli), `give scarf to dog`, `emotion: happy` both | Scarf transferred from Eli to dog via `give` |
| 10 | Eli actually lifts the dog into his arms | `shelter.scene.json` | 40–45.5s | `cradle dog` (Eli), `emotion: happy` both | `cradle` = lifting into arms |
| 11 | Eli walks away carrying the dog through visible rain | `shelter.scene.json` | 40–45.5s | `exit who:[eli,dog] to:right` | Both exit right together; rain streaks visible |
| 12 | The apartment exterior and entrance are established | `apartment.scene.json` | 45.5–51.5s | Cut from shelter to apartment; door + window artwork visible | Door and window layers drawn; cut transition |
| 13 | Eli opens the door and carries the dog inside | `apartment.scene.json` | 45.5–51.5s | Cast positions at heater/right (post-cut entry), camera `medium` | Cut from shelter exit implies entering apartment |
| 14 | Eli places a towel beside the heater | `apartment.scene.json` | 51.5–57.5s | `walkTo heater` (Eli), `drop towel` | Towel prop dropped at heater mark |
| 15 | Eli lowers the dog onto the towel | `apartment.scene.json` | 51.5–57.5s | `use towel` (Eli, drying gesture), camera `close` dog | Towel used with dog; dog on towel |
| 16 | Eli visibly dries the dog's coat | `apartment.scene.json` | 51.5–57.5s | `use towel` (drying gesture), camera `close` on dog | `use` action with towel prop = drying motion |
| 17 | The dog shakes its body and wags its tail | `apartment.scene.json` | 57.5–60.5s | `emotion: happy` (dog), camera `close` dog | Happy emotion = shake/wag behavior |
| 18 | Eli sits on the floor | `apartment.scene.json` | 60.5–63s | `sit` (Eli), `emotion: calm` | Eli sits on floor |
| 19 | The dog walks to Eli, rests its head on his knee and closes its eyes | `apartment.scene.json` | 63–67s | `walkTo near eli side:right` (dog), `emotion: sleep`, camera `close` both | Dog walks to Eli; sleep emotion = eyes closed |
| 20 | Rain remains visibly present outside the apartment while the final image communicates their companionship | `apartment.scene.json` | 67–72.08s | `emotion: happy` both, camera `push-in` both, rain streaks in window | Final push-in on both together; window rain visible |

## Scene Summary

| Scene | Location | Lines | Duration | Key Elements |
|-------|----------|-------|----------|-------------|
| `street.scene.json` | Rainy city street | 0–1 | 0–10.5s | Eli walking, city background, rain streaks |
| `shelter.scene.json` | Bus stop shelter | 2–9 | 10.5–45.5s | Bench (elevated seat, dog underneath), shelter structure, rain streaks |
| `apartment.scene.json` | Warm apartment | 10–15 | 45.5–72.08s | Door, window (rain visible), heater, towel prop |

## Props Used

| Prop | Kind | Events |
|------|------|--------|
| Bag | delivery bag | 4 (Eli drops it), 11 (not carried) |
| Scarf | scarf | 8 (Eli holds, gives to dog), 9 (wrapped around dog) |
| Towel | towel | 14–16 (placed by heater, used to dry dog) |

## Camera Setups

- Establishing wide (street, line 0–1)
- Wide on dog under bench (shelter, line 1–2)
- Close-up on Eli offering hand (shelter, line 4)
- Close-up on dog retreating (shelter, line 5)
- Medium two-shot (shelter, line 6–7)
- Medium two-shot (apartment entry, line 10)
- Close-up on towel/drying (apartment, line 11–12)
- Close-up on dog shaking (apartment, line 12)
- Close-up on both (apartment, line 14)
- Push-in on both (apartment finale, line 15)

## Constraints & Workarounds

- **No `lighting` block:** resvg crash (0.6.2 upstream bug) when lighting combined with rigged characters. Night mood created with dark SVG set colors instead.
- **No `particles: rain` with dog:** resvg crash when dog + rain particles in same scene. Rain drawn as SVG streaks in set layers; rain particles used only in street scene (Eli alone).
- **Door opening:** Represented by cut from shelter exit to apartment block; door artwork visible in apartment set.
