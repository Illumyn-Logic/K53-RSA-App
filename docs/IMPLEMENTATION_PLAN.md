# Implementation sequence

**Purpose:** file-level execution order; [ROADMAP](ROADMAP.md) alone owns milestone/issue status. **Reviewed:** 15 December 2026. **Baseline:** `v1/dev` HEAD `2aa9f16` plus uncommitted UI/UX work. **Status:** scoped implementation locally complete for review; documentation alignment current. No M2/M3 or Git mutation approval is implied.

The earlier pointer-only plan is superseded by this sequence. Requirements live in the [current PRD](prd.md); do not duplicate their acceptance rules here.

| Step | Scope and implementation references | Current result |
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

## Follow-on sequence, separate approval

1. Owner reviews the existing implementation and documentation; only then approve a bounded commit/push.
2. M2 / Issue #2: compatibility and protected source intake/upload exclusions; reproduce and preserve gates.
3. M3 / Issue #3: content rights/review, multi-set contracts, mode policies, snapshots and migration design.
4. M4: approved examination demonstration, with no XP/mastery/history or unfinished-practice impact.
5. M5: reviewed independently identified mock sets, separate statistics, editable answers and deferred feedback.
6. M6: comprehensive signs/rules/controls, class-specific learning and instructor-reviewed practical content.
7. M7: release identity/signing, actual devices/accessibility, refreshed security/content evidence and publication approval.

Source, icon, model and state integrity constraints remain in [AGENTS](../AGENTS.md). No package import, dependency change, real practical assessment, cloud operation or publication is authorised by this plan.
