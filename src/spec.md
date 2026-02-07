# Specification

## Summary
**Goal:** Build a single-page, interactive 5-scene Rose Day invitation with a cohesive rose-themed visual style, smooth transitions/animations, and locally served image/audio assets.

**Planned changes:**
- Implement state-driven navigation for a 5-scene flow (Scene 1 → 2 → 3 → 4 → 5) without page reloads.
- Apply a consistent rose-inspired theme (soft red/pink/soft white palette, romantic typography, gentle glow/shadows, smooth transitions).
- Scene 1: animated rose-petal background; popup “Hey!” then after 1s popup “Roshni”; box button “Click Here”.
- Scene 2: on click, rose-petal transition; show the provided Rose Day message popup; then show a playful cauliflower image popup/appearance.
- Scene 3: show a rose-shaped button under the message; animated arrow pointing to it with label “Click Here”.
- Scene 4: on rose click, soft rose transition; show apology popup text; box button “Theek hai ❤️ Click Here”.
- Scene 5: on button click, romantic rose-petal transition; show final message in cursive-style font; show fresh red roses image; enable floating rose petals; start background music only after the user gesture and provide a visible play/pause or mute/unmute control.
- Add required static assets under `frontend/public/assets/generated` and reference them locally with graceful fallbacks if an asset is missing.

**User-visible outcome:** Users can click through a romantic, animated 5-scene Rose Day invitation that reveals messages and playful surprises, ending with floating petals, a roses image, and optional background music controls.
