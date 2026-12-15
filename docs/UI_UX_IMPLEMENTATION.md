# Scoped UI/UX and learning-journey implementation

Implemented 14 December 2026; final review 15 December 2026. Working branch `v1/dev`, HEAD `2aa9f16`; reviewed main baseline `54058fc`. These are local changes pending owner review. Existing uncommitted onboarding work and source inputs were preserved. No commit, push, branch operation, dependency installation, cloud build or deployment is authorised by this assignment.

## Audit and implementation approach

This is the dated implementation/audit record, not the active product specification. The [current PRD](prd.md), [design system](DESIGN_SYSTEM.md), [learning framework](LEARNING_FRAMEWORK.md), [gamification policy](GAMIFICATION.md) and [driver framework](DRIVER_MODULES.md) now own ongoing requirements and subject detail. The subsequent documentation alignment amends the former vehicle-first policy without changing the existing storage fallback.

The initial screen/source inspection found four tabs without Profile, several repeated Home actions, arcade wording/controller emoji, functional emojis in topic/onboarding headings, card shadows, and an immediate daily check-in that granted XP without study activity. Vehicle selection in practice also overwrote the primary preference. Controls had no class-browsing context, and Drivers had no separate, honest preview entry.

The smallest compatible approach retains Expo Router, the existing Zustand store, persisted version-1 shape, assessment runner, shared question bank, learning-path recommendations, theme and UI components. It adds small icon/heading/vehicle/badge components and two screens rather than another application or assessment engine. The exact installed versions were inspected and the SDK 58 [reference](https://docs.expo.dev/versions/v58.0.0/) and [Router API](https://docs.expo.dev/versions/v58.0.0/sdk/router/) read before framework changes.

The scope conflicts with the earlier documentation-only milestone only in that it now explicitly authorises these runtime/UI changes. M2 dependency/build stabilisation (Issue #2) and M3 assessment/content (Issue #3) remain deferred. No provisional questions or new official practical procedures were introduced.

## Resulting navigation and flows

**Learn | Practice | Home | Progress | Profile** places Home centrally. Learn keeps `/study`; onboarding and returning-user redirects remain Home-led. Home presents greeting/context, Daily Quick Play, saved continuation/recommendation, Learners and unavailable Drivers pathways, a practice shortcut, XP/level/streak and recent results.

Learners opens Learn and its recommended signs/signals/markings → rules → controls foundation, with every topic accessible. Existing library/search/filter/detail actions, 18 rules lessons and seven motorcycle modules remain available. Controls have temporary class browsing and an honest shared-introduction limitation. Profile changes the primary vehicle objective; practice and controls can use another class without overwriting it. Heavy learners are no longer presented as universally pursuing Code 10/C1.

Practice presents Quick Play and Test / Mock Examination. Quick Play retains configurable mixed/topic questions, immediate feedback, answer locking, answer review, saved deadlines and replacement confirmation. Mock examinations remain Coming soon; no set or scoring configuration is fabricated.

Profile is local only: primary vehicle objective, earned/locked/future badge collection, resources, learner guide, privacy and a link to the existing confirmed reset in Progress. There is no account or cloud service.

## Daily activity and compatibility

- Configuration: `DAILY_MIN_ANSWERS = 5`, `DAILY_BONUS_XP = 25` in [dailyActivity.ts](../utils/dailyActivity.ts).
- The daily entry opens a five-question mixed configuration. Every selected question must be answered and the set submitted. Any qualifying Quick Play set can satisfy the daily activity; correctness is not a condition.
- Existing practice XP remains 30 below the 80% practice target and 60 at/above it. The first qualifying local-day submission adds 25 daily XP, giving 55 or 85 total for that set. Subsequent sets retain their normal 30/60 practice XP.
- Opening the app/setup, answering without submission, abandoning, submitting partially answered questions or completing fewer than five earns no daily bonus. The small rules/controls pools remain usable but are labelled too short for that bonus.
- `submitTest()` updates history, active attempt and rewards together. Existing duplicate/stale submission guards are retained and an explicit history-ID guard also rejects a restored active snapshot of a submitted attempt.
- Existing local-date and calendar-day utilities determine bonus/streak transitions. Dates at/before the previous reward cannot claim again; consecutive days extend streaks and a gap restarts the active streak.
- Storage remains version 1: no new persisted fields, destructive migration or historical result rescore. Old XP/streaks/badge IDs and same-day check-in dates remain valid. Hydration never scans/rewards history. A valid old active attempt can qualify when actually completed and submitted under the new policy.

## Drivers and badge presentation

Drivers remains disabled Coming soon. A separate Driver Preview requires a local class choice before module previews appear. All classes have illustrative pre-trip and road-test sections; light/heavy have alley-docking previews and light has parallel parking. A clearly labelled sample report shows placeholder completion, assessed areas, improvements, instructor feedback and a next step. No official procedure, assessment, progress, reward or readiness claim is asserted. Class applicability and full practical content still require independent verification.

The owner's kit README, manifest, literal TypeScript registry and preview sheet were inspected. Runtime code uses transparent PNGs through `AppIcon`; no SVG dependency was added. Navigation tint, descriptive text, decorative-image accessibility and disabled presentation are consistent. Original traffic-sign illustrations remain untouched. The original supplied kit stays intact locally; SVG/mono/contact-sheet alternatives are not runtime imports.

All 12 badge concepts are visible with status labels. Only stored `Streak 3` and `Road Legend` awards map to Daily Practice and Consistent Learner artwork, retaining their original names and historical meanings. Other concepts remain proposed/unavailable. Mock awards are unavailable and Road Ready confers no certification.

The badge gallery now distinguishes earned, locked, proposed and unavailable states in both visible copy and accessibility labels. Mock Completed and Mock Passed are unavailable; Road Ready and other knowledge concepts remain proposed. Profile also shows the selected primary objective with Learner category context.

## Change inventory

Added runtime files: `app/(tabs)/profile.tsx`, `app/drivers-preview.tsx`, `components/BadgeGallery.tsx`, `components/VehicleSelector.tsx`, `components/ui/AppIcon.tsx`, `components/ui/SectionHeading.tsx`, `utils/dailyActivity.ts`. The owner-supplied `assets/K53-RSA-Icon-Kit/` remains a new local asset package.

Modified runtime files: tab layout, Home, Practice, Progress, Learn, onboarding index, controls category route, About, Resources, Motorcycle, WelcomeFlow, CategoryCard, Card, `store/useAppStore.ts`, `utils/learningPath.ts`. Existing onboarding edits were extended, not discarded. Question files, sign data/artwork, model IDs, dependency manifests, lockfile, ignores and CI gates remain unchanged.

Tests: new `__tests__/designJourney.test.tsx`; updated store, hydration and study-flow tests; the existing owner's onboarding test changes are preserved. Coverage collection adds the daily helper without lowering thresholds. Shared project context, architecture, journey, roadmap, decisions, exam-engine and handover documents are updated.

Five after-review PNG screenshots were added in `docs/review/ui-ux-2026-12-15/`. Review also increased web-only picker controls to 48 pixels and replaced the last onboarding brand label. Native picker sizing was preserved.

## Validation and visual evidence

Final command outcomes are recorded in [HANDOVER](HANDOVER.md). Initial runs exposed a tab API typing error and test-mock/assertion issues, corrected during development. Full validation reaches the existing two lint warnings in the generated modernize hook; those warnings and the zero-warning gate were preserved. Separate coverage execution was necessary because the chained command stops before Jest.

| Final check, 15 December 2026 | Actual result |
| --- | --- |
| `npm.cmd run validate` | Signs and TypeScript passed; lint failed on two pre-existing generated-hook warnings; chained Jest skipped |
| `npm.cmd run test:coverage` | 12 suites / 108 tests passed; statements 90.79%, branches 93.60%, functions 87.36%, lines 94.76%; thresholds unchanged |
| `npm.cmd run typecheck` | Passed after final UI adjustments |
| `npm.cmd exec --offline -- eslint app components store utils __tests__ jest.config.cjs --max-warnings=0` | Passed after final UI adjustments |
| Offline `npm.cmd run export:web` | Passed, explicit exit 0; 1,917 modules / 1,035 assets; local export only |
| Local documentation links / `git diff --check` | Passed |
| Isolated browser smoke | Onboarding, central Home tabs, daily configuration/submission, saved reward/result reload, preview class isolation and Profile rendered successfully |
| Browser dimensions / keyboard | 320/390 pixel Practice had no page-level horizontal overflow; all three pickers measured 48 pixels; Enter activated Daily Quick Play |
| Native JS export / signed devices / native assistive technology | Not rerun / not available; no native readiness claim |

The implementation uses safe-area screens, responsive wrapping and an 860-pixel content maximum, existing 48-pixel buttons, labelled radio controls, decorative icons, scalable text and clear disabled states. Native device, keyboard and screen-reader behavior require direct validation; source review or JS export does not prove signed-device readiness.

The initial sandboxed Edge launch failed with GPU-process crashes. An approved launch outside the sandbox succeeded using an isolated review profile and synthetic local state. A five-question mixed submission scored 40% and correctly awarded 30 practice XP plus 25 daily XP, retained across reload. Switching preview vehicle classes left persisted state unchanged. These browser checks supplement the broader unit regression coverage; they do not replace physical-device or screen-reader testing.

After screenshots: [Home, 390 px](review/ui-ux-2026-12-15/home-mobile.png), [Practice, 390 px](review/ui-ux-2026-12-15/practice-mobile.png), [Practice, 320 px](review/ui-ux-2026-12-15/practice-narrow.png), [Driver Preview, 390 px](review/ui-ux-2026-12-15/driver-preview-mobile.png), [Profile, 1280 px](review/ui-ux-2026-12-15/profile-desktop.png). No before-change screenshots were captured, so the audit descriptions above provide the before-state evidence. Temporary review helpers/profile remain under ignored `.expo/ui-review/`; the five selected screenshots are real rendered app captures, not generated mockups.

## Remaining decisions and next work

Approve or revise the daily minimum/bonus and the two historical badge-art mappings after owner review. Decide future award conditions for the other ten badge concepts, practical-class applicability and full driver content, plus the reviewed examination contracts/content under M3. Controls remain two shared notes; the shared 87:3:2 question distribution is not complete category-specific exam coverage.

In-app positioning uses K53 RSA and road-knowledge/continuous-learning language. Native display-name/store identity remains the existing application configuration, to be resolved with release identity/configuration review rather than silently changing M2 build scope.

Recommended next task is the separately approved M2 stabilisation: address the existing compatibility gate and source-upload exclusions, including the untouched untracked `data/Demo-Mock/` intake, then rerun the complete engineering gates. Complete physical-device/accessibility review before release. No automatic staging of source packages or cloud upload is permitted.
