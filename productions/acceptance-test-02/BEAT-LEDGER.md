# Beat-Coverage Ledger — Acceptance Test 02

**Source narration:** `narration.txt` (~190 words, ~65s estimated)
**Production:** `productions/acceptance-test-02/`
**Characters:** Eli (human courier), Dog (small brown stray)
**Locations:** Bus shelter (night, rainy), Apartment interior (warm)
**Render target:** 1280×720, 24 fps, H.264 MP4, no audio

## Event → Visual Action Mapping

| # | Narration Event | Visual Action | Scene | Approx. Time | Director Beat |
|---|-----------------|---------------|-------|-------------|---------------|
| 1 | Rainy city evening, Eli walks home through empty city | Eli walks left→right, wide shot, city background | Street | 0–5s | `walk`, camera `wide` |
| 2 | Dog hiding beneath bus-stop bench | Dog sits at bench mark, partially obscured | Shelter | 5–9s | cast at `benchL` |
| 3 | Dog wet, trembling when car passes | Dog emotion `scared`, subtle shake | Shelter | 9–13s | `emotion: scared` |
| 4 | Eli stops, sets down bag, kneels at distance | Eli stops walking, puts down bag prop, kneels | Shelter | 13–18s | `walk` end, `drop`, `sit` |
| 5 | Eli offers open hand | Eli arm extends, hand open | Shelter | 18–20s | `gesture: present` |
| 6 | Dog retreats when shelter rattles in wind | Dog moves back, emotion `scared`, fx `surprise` | Shelter | 20–24s | `walk` back, `emotion: scared`, `fx: surprise` |
| 7 | Eli stays still, doesn't chase | Eli holds kneeling pose, emotion `calm` | Shelter | 24–25s | `emotion: calm`, hold |
| 8 | Dog emerges, sniffs fingers, touches hand | Dog walks to Eli, emotion `curious` | Shelter | 25–31s | `walk` forward, `emotion: curious` |
| 9 | Eli wraps dry scarf around dog | Scarf prop wraps dog | Shelter | 31–35s | `wear` (scarf on dog) |
| 10 | Eli lifts dog into arms | Eli cradles dog | Shelter | 35–39s | `cradle` |
| 11 | Eli walks away through rain carrying dog | Eli exits carrying dog | Shelter → Walk-home | 39–44s | `exit` carrying, camera `follow` |
| 12 | Transition to apartment | Cut to apartment interior | Walk-home → Apartment | 44–45s | block transition |
| 13 | Eli opens door, carries dog inside | Eli enters apartment carrying dog | Apartment | 45–48s | `enter` carrying |
| 14 | Places towel by heater, lowers dog, dries coat | Towel prop placed, dog lowered, drying gesture | Apartment | 48–54s | `putDown`, `gesture` |
| 15 | Dog shakes, wags tail | Dog emotion `happy`, tail wag | Apartment | 54–57s | `emotion: happy`, `gesture: wag` |
| 16 | Eli sits on floor | Eli sits | Apartment | 57–59s | `sit` |
| 17 | Dog walks to Eli, rests head on knee, closes eyes | Dog walks to Eli, emotion `sleep` | Apartment | 59–63s | `walk`, `emotion: sleep` |
| 18 | Rain continues outside, neither alone | Final emotional framing, both together | Apartment | 63–65s | camera `close`/`push-in` |

## Constraints & Workarounds

- **No `lighting` block:** resvg crash (0.6.2 upstream bug) when lighting + rigged characters. Night mood created with dark SVG set colors instead.
- **No `particles: rain` with dog:** resvg crash when dog + rain particles. Rain drawn as static SVG line streaks in set layers instead.
- **No TTS/voice/music/sound:** Silent video per workflow rules.

## Blocks

| Block | ID | Lines | Set | Mood |
|-------|----|-------|-----|------|
| 1 | street | 0–1 | street | evening |
| 2 | shelter | 2–9 | shelter | night |
| 3 | walk-home | 9 | shelter (exit) | night |
| 4 | apartment | 10–15 | apartment | warm interior |

## Props

| Prop | Kind | Used By | Event |
|------|------|---------|-------|
| Bag | delivery bag | Eli | Event 4 (put down), Event 11 (not carried) |
| Scarf | scarf | Eli → Dog | Event 9 (wrapped around dog) |
| Towel | towel | Eli | Event 14 (placed by heater) |

## Camera Setups

- Establishing wide (street, block 1)
- Medium two-shot (shelter, block 2)
- Close-up on hand offer (shelter, block 2)
- Follow/track (walk-home, block 3)
- Medium close-up (apartment, block 4)
- Emotional final close-up (apartment, block 4, line 15)
