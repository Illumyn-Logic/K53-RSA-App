# Implementation sequence

Same-day paper-demo follow-up, **17 December 2026**: compare supplied sign PNGs read-only → confirm 34 archive duplicates without source removal → keep exact Test 1 source mapping → add optional per-paper preparation/demo reference and validated return/start navigation → preserve mock deadlines and practice → run focused/full regressions, type/lint and source/docs checks. No dependency repair, new persistence schema or Git write is part of this follow-up.

Examination execution **17 December 2026** (ADR-021): inspect supplied package → preserve source/review flags → add typed set/configuration/media contracts and two test-only synthetic papers → reuse runner/question controls and transition helpers → additive v2 mock state/demo isolation → code/paper selector and paged section/answer results → compatibility/isolation/UI/media tests → source/docs/validation report. This sequence implements development behavior; reviewed publication, M2 repairs, signed devices and Git writes remain separate.

**Purpose:** file-level execution order; [ROADMAP](ROADMAP.md) alone owns milestone/issue status. **Reviewed:** 16 December 2026. **Baseline:** `v1/dev` HEAD `8980ac8` plus pending refinements. The table below records the earlier UI/UX sequence; current additions follow. ADR-021 later authorizes and implements the local examination/demo runtime; M2 repairs and deployment remain separate work. No Git mutation approval is implied.

The earlier pointer-only plan is superseded by this sequence. Requirements live in the [current PRD](prd.md); do not duplicate their acceptance rules here.

| Step | Scope and implementation references | Historical 15 December result (later additions above) |
| --- | --- | --- |
| 1. Design audit | Existing routes, tokens, repeated actions, emoji usage, privacy and state boundaries | Completed; findings in [UI/UX report](UI_UX_IMPLEMENTATION.md) |
| 2. Navigation and icons | [Tab layout](<../app/(tabs)/_layout.tsx>), [AppIcon](../components/ui/AppIcon.tsx), [icon registry](../assets/K53-RSA-Icon-Kit/iconAssets.ts) | Five tabs and static PNG icons implemented |
| 3. Home dashboard | [Home](<../app/(tabs)/home.tsx>), [SectionHeading](../components/ui/SectionHeading.tsx) | Daily activity, continuation, pathways, progress and recent results implemented |
| 4. Shared learning foundation | [Learn](<../app/(tabs)/study.tsx>), [learningPath](../utils/learningPath.ts), [CategoryCard](../components/study/CategoryCard.tsx) | Common ordered foundation, no topic locks; old vehicle-first policy superseded |
| 5. Cross-vehicle exploration | [Profile](<../app/(tabs)/profile.tsx>), [controls route](<../app/study/[id].tsx>), [VehicleSelector](../components/VehicleSelector.tsx) | Primary preference retained; temporary controls/practice browsing and motorcycle access implemented |
| 6. Practice hierarchy | [Practice](<../app/(tabs)/practice.tsx>), [runner](<../app/test/[id].tsx>) | Quick Play configurable; Test explicitly Coming soon; no separate engine |
| 7. Daily Quick Play | [dailyActivity](../utils/dailyActivity.ts), [store](../store/useAppStore.ts), [dates](../utils/dates.ts) | Submission qualification and once-per-day bonus implemented without schema changes |
| 8. Driver Preview | [Preview](../app/drivers-preview.tsx) | Local class selection, relevant illustrative modules/report; no progress writes |
| 9. Badge presentation | [BadgeGallery](../components/BadgeGallery.tsx) | Historical streak IDs mapped; remaining concepts future/unavailable |
| 10. Validation | [journey tests](../__tests__/designJourney.test.tsx), [store tests](../__tests__/store.test.ts), [hydration tests](../__tests__/hydration.test.ts), existing suites | 108 tests / 12 suites, typecheck, scoped lint and web export passed on 15 December; full lint remains blocked |
| 11. Documentation and handover | Current PRD, design, learning, reward, driver and engineering references | Current documentation-only assignment; latest evidence and approval boundary in [HANDOVER](HANDOVER.md) |

## Historical refinement sequence: 16 December

1. Preserve the nine pending manual-workflow documentation edits; compare Git/shared checkpoints and audit existing UI, state and owner-supplied resources.
2. Refine Home/Practice/BadgeGallery and sign controls; preserve navigation, catalogues and Driver Preview isolation.
3. Apply the owner's full-set points/progressive-path clarification: central reward policy and stable starter definitions; additive practice metadata/normalization and store guards; shared runner/results; regression coverage. Retain existing expiry semantics and provisional amounts pending final economy/expiry review.
4. Run the read-only [package audit](../scripts/review-exam-package.cjs); document rights/public visibility and targeted upload exclusions without source mutation.
5. Prepare the [coverage matrix](LEARNING_FRAMEWORK.md#content-coverage-and-development-sequence-16-december-2026) and [M3 contracts/migration proposal](EXAM_ENGINE.md#actual-contracts-identity-and-validation), with synthetic fixture design and no new production questions or examination runtime.
6. Validate and update handover with actual outcomes, changed files, open decisions and owner-review boundary.

## Follow-on sequence, separate approval

1. Owner reviews the existing implementation and documentation; only then approve a bounded commit/push.
2. M2 / Issue #2: compatibility and protected source intake/upload exclusions; reproduce and preserve gates.
3. M3 / Issue #3: review the implemented ADR-021 contracts, snapshots and additive migration; complete source rights/answer/class/configuration review before deployment.
4. M4: owner/device review of the implemented volatile demonstration; source examples require content review before deployment.
5. M5: review the implemented independent mock flow; supply/review the remaining papers before publication.
6. M6: comprehensive signs/rules/controls, class-specific learning and instructor-reviewed practical content.
7. M7: release identity/signing, actual devices/accessibility, refreshed security/content evidence and publication approval.

Source, icon, model and state integrity constraints remain in [AGENTS](../AGENTS.md). ADR-021 authorizes the source-derived development preview only. Dependency changes, real practical assessment, cloud operations and publication remain outside this plan.

## Continuous-learning execution: 16 December 2026 (ADR-020)

1. Audit current five fixed levels, archived random IDs, 92-question bank, v1 persistence and separate examination boundary.
2. Preserve existing identities/sets; record coverage, repetitions, applicability and missing later-stage content.
3. Apply explicit owner choices: untimed new guided, 5+5 first-completion XP, best/stars, daily questions from first completions only.
4. Add snapshot/policy compatibility, ledger/duplicate protection, corrections and daily state; reuse current runner/components.
5. Add fail-closed curated-content and after-level insight evidence framework with an empty insight catalogue.
6. Run regressions, type/lint/export/document checks and record actual limits in HANDOVER; stop for owner review before Git writes. Earlier dated implementation rows remain historical evidence.
