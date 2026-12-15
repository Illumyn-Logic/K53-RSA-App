# Implemented architecture

Reviewed: 15 December 2026 against `v1/dev` HEAD `2aa9f16` plus local UI/UX changes. **Purpose/status:** current technical implementation; unit/browser-tested where recorded, native validation still pending. Future assessment schemas remain proposals in [EXAM_ENGINE](EXAM_ENGINE.md). Requirements live in the [current PRD](prd.md); [PROJECT_CONTEXT](PROJECT_CONTEXT.md) defines status/governance and shared inventory.

## Runtime and routing

The application uses Expo SDK 58, React Native, React, TypeScript and Expo Router. [package.json](../package.json) and the lockfile define installed dependencies. The remaining compatibility failure is ENG-001 in [ROADMAP](ROADMAP.md).

The [tab layout](<../app/(tabs)/_layout.tsx>) orders Learn (`study`), Practice, Home, Progress, Profile, with `unstable_settings.initialRouteName = 'home'`; returning-user redirects explicitly target Home. This is implemented, not just a navigation proposal. Test / Mock Examination is a disabled entry inside Practice, not a mock runner route.

| Route / responsibility | Source |
| --- | --- |
| Hydration, splash, storage warning, navigation/error boundary | [Root layout](../app/_layout.tsx) |
| `/` entry redirect | [Entry](../app/index.tsx) |
| Introduction and journey selection | [Onboarding](<../app/(onboarding)/index.tsx>), [WelcomeFlow](../components/onboarding/WelcomeFlow.tsx) |
| Learn (`study`), Practice, Home, Progress, Profile | [Tab routes](<../app/(tabs)>) |
| Illustrative, isolated Drivers preview | [Preview](../app/drivers-preview.tsx) |
| `/study/road_signs`, `/study/road_rules`, `/study/vehicle_controls` | [Category route](<../app/study/[id].tsx>) |
| Individual signs / rule lessons | [Sign route](<../app/study/road_signs/[signId].tsx>), [lesson route](<../app/study/road_rules/[lessonId].tsx>) |
| Active practice / saved result | [Runner](<../app/test/[id].tsx>), [results](../app/test/results.tsx) |
| Guidance, resources, motorcycle modules, privacy | [Guide](../app/learners-guide.tsx), [resources](../app/resources.tsx), [motorcycle](../app/motorcycle.tsx), [about](../app/about.tsx) |

`/study/road_signs` and `/study/road_rules` resolve through the dynamic category route, not separate course index files. Results use `/test/results?id=<local result id>`. Missing sessions/results and unknown content IDs have recovery UI. The root waits for hydration before exposing navigation; onboarding completes at the final learning action after the introduction/journey choice.

## UI and learning content

`components/ui` provides Screen, buttons, cards, progress and question controls. `SafeAreaRoot` has native/web implementations. The existing light design system lives in `constants/theme.ts`; direct icon imports avoid loading an unnecessary icon-family barrel.

Home composes `Screen`, `Card`, `SectionHeading`, `Button` and `ProgressBar`. Learn uses `CategoryCard` with the existing learning-path selector; Profile composes `VehicleSelector` and `BadgeGallery`. Practice configures the existing runner, never a separate Quick Play engine. [DESIGN_SYSTEM](DESIGN_SYSTEM.md) owns exact tokens, component states, custom PNG/static registry and decorative-icon semantics; hardcoded screen styles remain alongside theme tokens. The supplied SVG/mono alternatives are not runtime imports and no dependency was added for them.

`RoadSignsCourse` provides a virtualized responsive grid, family/group filters, search and a sign reader. `RoadRulesCourse` provides chapter search, lessons, vehicle notes, revealable self-checks and references. Self-checks use local component state and do not create scored results or XP. Controls currently render introductory question/answer notes.

[learningPath.ts](../utils/learningPath.ts) derives topic counts and recommendations. [progress.ts](../utils/progress.ts) aggregates question-weighted category scores, including mixed results with snapshots. Unpractised topics have null scores. `topicMap.json` groups resource topics; it does not provide per-question topic filtering.

The common foundation is identical for all primary vehicle classes; `code8` remains the default/fallback, not a vehicle-first curriculum. Exact educational hierarchy, personalisation limits and continuous-learning direction belong in [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md).

## State and persistence

[useAppStore.ts](../store/useAppStore.ts) owns setup, vehicle preference, `currentTest`, bounded `testHistory`, gamification and motorcycle module completion. There is one active attempt slot. Persisted fields include setup/profile, selected vehicle, current attempt, history, XP/streak/badges and completed modules; hydration readiness and action functions are not persisted.

Storage uses key `k53-app-store`, version **1**, Zustand persist middleware and explicit `hydrateApp()`. [persistedState.ts](../utils/persistedState.ts) normalizes legacy/malformed state during migration and merge. It validates question structure, sign references, unique question IDs, answer bounds, attempt length and an exact 30-minute deadline interval. Valid history scores can survive without malformed review snapshots. History is deduplicated and capped at 100 results.

[storage.ts](../utils/storage.ts) selects AsyncStorage on native and localStorage on web. Writes are serialized. Read/write/quota failures trigger a visible warning and an in-memory fallback. Failed storage is not overwritten automatically. Explicitly confirmed reset uses the same queue, reports persistence failure and preserves onboarding/profile/vehicle preference.

Saved results retain question/options/answer/explanation snapshots. Artwork resolves through sign IDs in the current catalogue; legacy S2/S3 phase questions have explicit illustration handling. Snapshot preservation does not currently provide general content-versioned artwork resolution. Future catalogue changes and mode migration need review rather than reinterpretation of historical records.

### Actual interfaces and ownership

| Interface / state | Actual contract and owner |
| --- | --- |
| `VehicleType`, `UserProfile` | `code8 \| code10 \| code1`; `learner \| driver` in [models](../types/models.ts). High-level product pathways are not authentication accounts |
| `startTest(category, questions, vehicleType?) → string` | [Store](../store/useAppStore.ts) validates 1–100 unique questions, category consistency and vehicle, returns attempt ID; does not update primary preference |
| `CurrentTest` | `id`, full `questions`, aligned `(number \| null)[]` answers, category/vehicle, numeric `startedAt`/`expiresAt`, numeric `currentIndex`; no mode/set/version fields |
| `TestResult` | ID/date/category/totals/score/vehicle plus optional weak areas, elapsed seconds and question/answer snapshots; no mock sections or practical report fields |
| `answerQuestion`, `setQuestionIndex` | Validate bounds, locking/deadline and current position; navigation does not extend deadline |
| `submitTest(id?) → TestResult \| null` | One atomic result/reward/active-clearing update; guards stale ID, repeated submission and restored active IDs already in retained history |
| `setVehicleType` | Persists primary preference from onboarding, Profile or Learn selector; old attempt vehicle remains its own snapshot |
| Temporary class selections | Practice/controls use local component state; preview begins with local null class; none creates new persisted preference fields |
| `rewardDailyActivity(game, test)` | Pure policy helper called only inside submission; exact qualification/expiry/economy in [GAMIFICATION](GAMIFICATION.md) |
| `completeModule`, `resetProgress` | Validate authored reading ID/once-only award; confirmed reset clears learning while preserving setup/preferences and reports persistence failure |

Profile's current “primary learning objective” is the existing vehicle preference, not a newly persisted goals model. Driver Preview has no dependency on progress store actions; its placeholders are not implemented practical-module/report schemas. [DRIVER_MODULES](DRIVER_MODULES.md) describes that separate future contract.

## Practice data flow

1. The Practice tab reads category/count/vehicle selections. A study-topic handoff selects the matching category; replacing unfinished practice requires confirmation.
2. `questionBank` concatenates `data/questions.json` and `data/signQuestions.json`. `getQuestions()` filters by category, uses Fisher-Yates shuffling and caps the requested count to available content. Vehicle preference does not filter this pool.
3. `startTest()` validates the chosen set and stores full questions, null answers, category, vehicle, current index and absolute start/expiry timestamps.
4. `answerQuestion()` accepts a valid answer only before expiry and only while that question is unanswered. Both UI and store enforce practice locking.
5. The runner derives time from the absolute deadline, checks on focus/foreground and submits at expiry while active. Saving/exiting does not extend the deadline. There is no background submission worker; an expired saved attempt is handled when the runner is reopened.
6. `submitTest()` guards against duplicate/stale submissions. `scoreTest()` treats unanswered questions as incorrect, calculates percentage/weak categories, caps elapsed time at the deadline and retains snapshots.
7. Submission adds one result, clears the active slot and applies existing practice XP plus any eligible daily activity in that same update. [GAMIFICATION](GAMIFICATION.md) owns the exact current defaults, partial/expired behaviour, date/streak and badge rules. Hydration never rewards old history; no schema change was needed. Progress and recommendations read completed history.

Practice's temporary vehicle selection labels the attempt without changing the primary preference. Profile and the explicit Learn route selector update that preference; controls browsing and Driver Preview selections are local component state. Driver Preview never invokes progress/reward actions. [AppIcon](../components/ui/AppIcon.tsx) wraps literal PNG requires from the owner's kit, uses decorative accessibility semantics and supports tint/disabled presentation. [BadgeGallery](../components/BadgeGallery.tsx) maps two existing stored streak awards and labels the remaining concepts as future; no award conditions or IDs are invented.

The [models](../types/models.ts) have no assessment mode, dataset version, section results or typed editorial eligibility fields. `Question` has one optional `signId`, not an arbitrary illustration asset reference. `isQuestion()` checks shape and valid published sign references; it does not certify answers or rights. Current publication is controlled by which authored files are concatenated.

Accepted extension direction is one shared engine serving multiple mock tests/exam sets, with a possible initial two sets and room for more. Future attempts/results must identify the selected set and version, alongside mode and configuration. Current code implements none of that catalogue/selection behavior; the design belongs to the proposed assessment contract referenced above.

## Images and provenance

The canonical raw index is `data/101/signs.json`; the archive copy under `data/101/K53-101` must match. The maintained catalogue, review ledger and bundled images are separate from those raw files.

[sync-sign-assets.cjs](../scripts/sync-sign-assets.cjs) verifies complete editorial disposition, IDs, source paths, required teaching fields, official reference URLs, PNG dimensions and SHA-256 equality. It generates literal Metro `require()` calls in `data/signAssets.generated.ts`. `--check` verifies existing files without synchronizing them. No runtime API or CDN supplies sign artwork.

`QuestionIllustration` serves the runner and result review, with special handling for older saved signal-phase IDs. Proposed examination media should follow the static asset-resolution approach while retaining its own source/review metadata, not replace the road-sign catalogue.

## Checks, packaging and operations

`npm run validate` checks sign assets, TypeScript, lint and Jest coverage. The 12 suites cover onboarding, navigation/preview/badge journeys, learning/study flow, signs/rules, practice, daily eligibility, hydration, storage, persistence, scoring and store behavior. Coverage thresholds apply to selected core utilities (including daily activity) and the store, not every UI file. See the latest handover for actual outcomes and the existing generated-hook lint warnings.

`.github/workflows/ci.yml` is configured for validation, Expo compatibility, Doctor, a high/critical dependency audit gate, and web/native JavaScript exports. The 13 December main run passed validation but stopped at compatibility, skipping later gates. See [readiness](PRODUCTION_READINESS.md) for dated evidence rather than assuming the workflow is green.

`app.json` configures a single-page web export and generated native projects. `public/_redirects` and `_headers` provide SPA fallback and host headers. There is no web service worker. `eas.json` defines preview/production profiles; final native identifiers, signing and device validation remain owner-dependent release work.

`.easignore` replaces Git ignore rules for EAS uploads. Raw manuals, archive folders and local tooling are excluded, but the local SNA JSON exclusion is missing (ENG-002). The untracked local `data/Demo-Mock/` intake also needs protection before staging/upload. No cloud build or upload is part of this assignment. Local JavaScript export is distinct from native compilation, signing, device tests and store publication.
