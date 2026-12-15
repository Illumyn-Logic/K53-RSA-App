# Codex implementation brief — K53-101 examination module

Implement the K53-101 demo, practice and mock exam flows in the existing mobile repository. First inspect the actual framework, navigation, state management, asset bundling and existing road-sign catalog; preserve conventions and avoid introducing a backend solely for this feature.

## Inputs
Use `hmv-test-01.json`, `mock-images/`, `signs.json` and the candidate `images/` subset. The full catalog asset archive is linked in README. Do not rewrite source questions or answers without a review record. Never silently replace original mock illustrations with candidate signs.

## Build
1. Create a typed dataset loader and runtime validation (unique IDs, exactly three options A/B/C, answer ID exists, correct illustration paths, candidate references resolve to the catalog). Support multiple images and bundled local images on the target mobile framework.
2. Add an exam home screen with Demo (4), Practice (category selection) and HMV Mock (64; 60 minutes).
3. Implement a shared question view: current/total, prompt, image(s) at legible size with zoom where appropriate, A/B/C single selection, previous/next and accessible controls. No answer leakage in mock mode.
4. Implement a demo completion screen and start a clean mock session. For mock mode add countdown, persistence, question review with answered/unanswered states, end-test confirmation, automatic expiry and idempotent submission.
5. Derive category scores from selections; compare rules >=22, signs >=23, controls >=6. Unanswered = zero. All three required for a provisional pass. Separate demo answers from mock results. Expose content review status; production scoring must be gated until the dataset is reviewed.
6. Add a results and review screen showing selected versus suggested answer, source page and related sign links. No invented explanations; use a placeholder until approved content exists. Label all current answers as provisional.
7. Add tests for thresholds (51 overall can still fail if a category misses its threshold), zero answers, full marks, deadline persistence/expiry, duplicate IDs, option integrity, missing images, demo isolation, no answer leakage and source order. Use 28/28/8 provisional category counts. Confirm offline use and mobile image resolution.

## Deliverables
Implement within existing project conventions, report changed files, tests and remaining content-review issues. Do not deploy or commit without the user's direction. No API required for this phase. Later support versioned content delivery and reviewed answer keys.
