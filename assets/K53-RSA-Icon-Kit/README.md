# K53 RSA — Icon Kit v1.0.0

48 standalone UI icons and 12 standalone achievement badges, designed for K53 RSA. Original geometric outline artwork; no emoji or game-controller symbols. Practice is represented by assessment sheets, Quick Play by a short quiz with a speed accent. No app screens or mockups.

## Files
- `svg/`: editable vector originals (32 × 32 UI viewBox; 64 × 64 badges).
- `png/`: transparent 192 × 192 PNGs for native bundling; render at the desired logical size.
- `mono/`: single-ink SVG alternatives for UI icons; badges remain colour only.
- `manifest.json`: stable semantic IDs, labels, and relative asset paths.
- `iconAssets.ts`: optional static literal-require registry for Expo Metro. Copy together with `png/`; no dependency installation required.
- `preview.png`: contact sheet for asset selection.

## Suggested use
Home, Learn, Practice, Progress, Profile navigation; Home in the middle if adopted. Learners and Drivers entry points; Drivers is a future/demo feature, not an enabled training product. Road signs, rules, controls in that order as recommended learning navigation, with all vehicle classes accessible. Quick Play and mock test are assessment activities, not arcade games. Daily check-in artwork is intended for completion of the required Quick Play activity, not opening the app. No check-in thresholds or XP rules encoded in assets.

Driver skills: pre-trip inspection, alley docking, parallel parking, road test, hill start, turning, reversing, report and coming soon. These are semantic UI symbols, not instructional diagrams; applicability depends on vehicle class and reviewed course content. Sign and signal icons are category symbols, not official regulatory artwork.

Badges are candidate achievements, not approved award logic. Award conditions, streak lengths, mock pass configuration and any driver-readiness claims must be separately approved. `road-ready` is a symbolic candidate badge only, not licence certification. Use accessible text labels, 24–32 logical px for UI icons and 48–64 for achievements. Render monochrome navigation icons with platform-appropriate tint; retain colour badges at larger sizes. Confirm contrast on actual backgrounds.

## Integration
Use PNGs via React Native Image and the provided static mapping; SVG originals are for editing or use with an existing approved SVG renderer. Do not add dependencies solely for this kit. Avoid copying all alternate formats or preview files into the runtime bundle. Keep only selected PNGs + a matching registry, and preserve the original ZIP in private Drive as the asset master. Do not copy node_modules, caches, build outputs or source exam material. No Git changes or feature implementation are part of this delivery.
