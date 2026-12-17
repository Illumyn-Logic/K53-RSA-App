# Implemented architecture

Latest implementation review: **17 December 2026**, same baseline plus pending work. Shared AssessmentRunner/QuestionCard and answer helpers serve practice/demo/mock; exam snapshots, per-set saves and separate results extend the existing store. Storage v2 is additive, not the earlier proposed nested rewrite. See [EXAM_ENGINE](EXAM_ENGINE.md) for actual contracts and HANDOVER for validation limits.

Reviewed: 16 December 2026 against `v1/dev` HEAD `8980ac8` plus pending refinements. **Purpose/status:** current technical implementation; latest validation belongs in HANDOVER, native validation still pending. Implemented examination contracts and publication limits are owned by [EXAM_ENGINE](EXAM_ENGINE.md). Requirements live in the [current PRD](prd.md); [PROJECT_CONTEXT](PROJECT_CONTEXT.md) defines status/governance and shared inventory.

## Runtime and routing

The 17 December paper-preparation follow-up stays in `/exams` with validated paper/version/code query context. Catalogue entries can identify an associated demo; a supplied paper without its own uses the existing interface demo. Active/result routes carry a validated return reference, enabling Start/Resume after demo and preparation on exit. This adds no persisted fields, storage version or route files; only explicit full-paper start creates a new mock/deadline. [EXAM_ENGINE](EXAM_ENGINE.md) owns these policies.

The application uses Expo SDK 58, React Native, React, TypeScript and Expo Router. [package.json](../package.json) and the lockfile define installed dependencies. The remaining compatibility failure is ENG-001 in [ROADMAP](ROADMAP.md).

The [tab layout](<../app/(tabs)/_layout.tsx>) orders Learn (`study`), Practice, Home, Progress, Profile, with `unstable_settings.initialRouteName = 'home'`; returning-user redirects explicitly target Home. This is implemented, not just a navigation proposal. Practice opens /exams for code selection; /exams/[id] and /exams/results use the shared assessment runner and separate mock state.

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
| Code/paper selector, active examination and results | [Selector](../app/exams/index.tsx), [examination](<../app/exams/[id].tsx>), [results](../app/exams/results.tsx); shared [AssessmentRunner](../components/assessment/AssessmentRunner.tsx) |
| Guidance, resources, motorcycle modules, privacy | [Guide](../app/learners-guide.tsx), [resources](../app/resources.tsx), [motorcycle](../app/motorcycle.tsx), [about](../app/about.tsx) |

`/study/road_signs` and `/study/road_rules` resolve through the dynamic category route, not separate course index files. Results use `/test/results?id=<local result id>`. Missing sessions/results and unknown content IDs have recovery UI. The root waits for hydration before exposing navigation; onboarding completes at the final learning action after the introduction/journey choice.

## UI and learning content

`components/ui` provides Screen, buttons, cards, progress and question controls. `SafeAreaRoot` has native/web implementations. The existing light design system lives in `constants/theme.ts`; direct icon imports avoid loading an unnecessary icon-family barrel.

Home composes `Screen`, `Card`, `SectionHeading`, `Button` and `ProgressBar`. Learn uses `CategoryCard` with the existing learning-path selector; Profile composes `VehicleSelector` and `BadgeGallery`. Practice configures the existing runner, never a separate Quick Play engine. [DESIGN_SYSTEM](DESIGN_SYSTEM.md) owns exact tokens, component states, custom PNG/static registry and decorative-icon semantics; hardcoded screen styles remain alongside theme tokens. The supplied SVG/mono alternatives are not runtime imports and no dependency was added for them.

`RoadSignsCourse` provides a virtualized responsive grid, family/group filters, search and a sign reader. `RoadRulesCourse` provides chapter search, lessons, vehicle notes, revealable self-checks and references. Self-checks use local component state and do not create scored results or XP. Controls currently render introductory question/answer notes.

[learningPath.ts](../utils/learningPath.ts) derives topic counts and recommendations. [progress.ts](../utils/progress.ts) aggregates question-weighted category scores, including mixed results with snapshots. Unpractised topics have null scores. `topicMap.json` groups resource topics; it does not provide per-question topic filtering.

The common foundation is identical for all primary vehicle classes; `code8` remains the default/fallback, not a vehicle-first curriculum. Exact educational hierarchy, personalisation limits and continuous-learning direction belong in [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md).

## State and persistence

[useAppStore.ts](../store/useAppStore.ts) owns setup, vehicle preference, `currentTest`, bounded `testHistory`, gamification and motorcycle module completion. There is one active practice slot, independent mock slots keyed by set/version and a volatile demo slot. Persisted fields include setup/profile, selected vehicle, current attempt, history, XP/streak/badges and completed modules; hydration readiness and action functions are not persisted.

Storage uses key `k53-app-store`, version **2**, explicit hydration and normalization. Valid legacy timed attempts retain exact 30-minute intervals; new untimed guided attempts require a valid level snapshot and the new reward policy. Ordinary history is deduplicated/capped at 100; guided performance and stable completion IDs are separately persisted. See the compatibility contract below.

[storage.ts](../utils/storage.ts) selects AsyncStorage on native and localStorage on web. Writes are serialized. Read/write/quota failures trigger a visible warning and an in-memory fallback. Failed storage is not overwritten automatically. Explicitly confirmed reset uses the same queue, reports persistence failure and preserves onboarding/profile/vehicle preference.

Saved results retain question/options/answer/explanation snapshots. Artwork resolves through sign IDs in the current catalogue; legacy S2/S3 phase questions have explicit illustration handling. Snapshot preservation does not currently provide general content-versioned artwork resolution. Future catalogue changes and mode migration need review rather than reinterpretation of historical records.

### Actual interfaces and ownership

| Interface / state | Actual contract and owner |
| --- | --- |
| `VehicleType`, `UserProfile` | `code8 \| code10 \| code1`; `learner \| driver` in [models](../types/models.ts). High-level product pathways are not authentication accounts |
| `startTest(category, questions, vehicleType?, guidedLevelId?) → string` | [Store](../store/useAppStore.ts) validates 1–100 unique questions, category/vehicle and optional level composition/unlock; returns attempt ID without changing primary preference |
| `CurrentTest` | Full questions/answers, category/vehicle, start/index, `expiresAt: number \| null`, optional guided ID/snapshot/reward policy; no exam mode/set/configuration fields |
| `TestResult` | Score/weak areas/elapsed time and full answer snapshots, optional guided identity/version/objectives and reward policy; no mock section results |
| `ExamSet`, `ExamAttempt`, `ExamResult` | Versioned set/configuration/question/media snapshots, target learner code, editable answers, exact deadline and section result/outcome in [assessment types](../types/assessments.ts); separate from legacy practice contracts |
| `startExam`, `answerExam`, `navigateExam`, `submitExam`, `abandonExam` | Validate catalogue/publication/eligibility, retain independent active slots, finalize once into mock-only history; demonstration remains volatile; no practice or reward writes |
| `answerQuestion`, `setQuestionIndex` | Validate bounds, locking/deadline and current position; navigation does not extend deadline |
| `submitTest(id?) → TestResult \| null` | One atomic result/reward/active-clearing update; guards stale ID, repeated submission and restored active IDs already in retained history |
| `setVehicleType` | Persists primary preference from onboarding, Profile or Learn selector; old attempt vehicle remains its own snapshot |
| Vehicle choice during practice | Practice uses the saved primary objective as an attempt label; the Learn-topic handoff does not add a temporary class selector. Controls browsing and Driver Preview selection remain local and do not overwrite the primary preference |
| Completion/daily policy helpers | Named guided 5+5 and free 30/60 policies; daily first-completion accumulation; per-level/version performance ledger. Exact semantics in [GAMIFICATION](GAMIFICATION.md) |
| `completeModule`, `resetProgress` | Validate authored reading ID/once-only award; confirmed reset clears learning while preserving setup/preferences and reports persistence failure |

Profile's current “primary learning objective” is the existing vehicle preference, not a newly persisted goals model. Driver Preview has no dependency on progress store actions; its placeholders are not implemented practical-module/report schemas. [DRIVER_MODULES](DRIVER_MODULES.md) describes that separate future contract.

## Practice data flow

### Versioned guided path and compatible persistence

Five fixed version-1 levels in [quickPlayPath](../utils/quickPlayPath.ts) reuse the existing runner/store. New guided attempts use `expiresAt: null` and `guidedRewardPolicy: guided-performance-v1`; valid older numeric deadlines retain their exact interval and legacy 30/60 completion policy. Free topic practice and archived random replays remain timed. Answer locking/feedback remains shared; only timed attempts register countdown/expiry behavior.

Attempts/results optionally contain `guidedLevelSnapshot` (ID/version/title/objective/ordered IDs). Normalization retains valid historical snapshots even when a version is unavailable; an unknown version cannot earn free-practice completion XP or unlock a different curated achievement. An untimed save without the new policy and valid snapshot is invalid. Existing IDs/question sets remain immutable; materially revised content needs a reviewed identity/version strategy. Current artwork is still resolved through maintained sign IDs, not a newly versioned media system.

Persisted additive fields are `completedQuickPlayLevels`, `quickPlayPerformance` and `dailyLearningActivity`. Stable completion IDs are deduplicated without the old 100-entry cap; unavailable/future IDs are retained. The 100-result cap applies only to ordinary history. The performance ledger is keyed by level/version and stores first/latest/best complete result snapshots, distinct completed-attempt IDs, latest answers and original first-mistake snapshots. `historyBasis` records whether only retained historical evidence was available. Full older attempt history is not reconstructed.

Normalization can seed performance from valid retained complete guided snapshots, but never XP, completion IDs or daily credit. Daily totals are derived from saved credited level IDs and completion/performance evidence rather than trusting a malformed counter. Submission atomically records result, first completion, reward, daily credit and performance. Ledger attempt IDs prevent restored guided submissions from counting again after history clearing. History clearing retains completion/performance/rewards; confirmed progress reset removes learning data and preserves setup/profile/vehicle.

Storage key/version are `k53-app-store` / 2 with additive normalization; existing top-level practice ownership remains. Existing saves need no destructive rewrite. Older binaries are not guaranteed to preserve new metadata or untimed attempts on downgrade. The compact performance/attempt-ID ledger grows with use; storage failure handling remains in place, and long-term retention/compaction requires a separate policy.

[quickPlayContent](../data/quickPlayContent.ts) pins the inherited foundation question signatures and holds empty reviewed-question/insight manifests. New or changed questions fail curated selection until exact signature/review evidence matches. [learningContent](../utils/learningContent.ts) checks editorial/answer/rights/source evidence and regulatory dates/applicability. Insight rendering is after-level only and the catalogue is empty. This scoped gate does not recertify the wider legacy bank.

### Shared practice lifecycle

1. Practice offers the next fixed curated level or a completed replay. Learn opens a bounded free topic set. Home's daily link opens the curated path rather than a random set. Replacement of unfinished practice requires confirmation.
2. `startTest` validates category, vehicle, unique ordered published question IDs and sequence access. It saves question snapshots, index, start time, guided snapshot/policy and the appropriate deadline.
3. Answers lock after immediate feedback. Guided levels have no countdown; timed free/legacy attempts reject late answers and finalize on focused/foreground expiry. No background worker is added.
4. Full submission unlocks irrespective of score. First-completion XP uses the pinned policy; replay is zero XP/daily credit. Only first full guided completions accumulate daily questions.
5. Results show saved answers, incorrect-only review, related Learn links, replay/continue, completion stars and preserved best. First/latest/best results remain accessible from the ledger when ordinary history is gone. Partial submissions remain in ordinary history without completion stars.
6. Home offers continuous learning to both audiences and labels history-derived correction recommendations honestly. No new question, backend, practical outcome or examination mode is created.

Exact reward/daily semantics belong in [GAMIFICATION](GAMIFICATION.md), coverage/insights in [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md). Demo/mock definitions, ordered versioned media, separate active/history ownership and publication gates are implemented under [EXAM_ENGINE](EXAM_ENGINE.md); provisional Test 1 selection is development-only. Driver Preview continues to call no progress/reward actions.

## Images and provenance

The canonical raw index is `data/101/signs.json`; the archive copy under `data/101/K53-101` must match. The maintained catalogue, review ledger and bundled images are separate from those raw files.

[sync-sign-assets.cjs](../scripts/sync-sign-assets.cjs) verifies complete editorial disposition, IDs, source paths, required teaching fields, official reference URLs, PNG dimensions and SHA-256 equality. It generates literal Metro `require()` calls in `data/signAssets.generated.ts`. `--check` verifies existing files without synchronizing them. No runtime API or CDN supplies sign artwork.

`QuestionIllustration` serves the runner and result review, with special handling for older saved signal-phase IDs. Examination media uses a separate literal static registry with version/hash references and preserved source review metadata; original crops never replace the maintained road-sign catalogue.

## Checks, packaging and operations

`npm run validate` checks sign assets, TypeScript, lint and Jest coverage. The suites cover onboarding, navigation/preview/badge journeys, study, signs/rules, practice, daily eligibility, hydration, storage, persistence, scoring, examinations and store isolation. Coverage thresholds apply to selected core utilities (including exam validation/persistence) and the store, not every UI file. See the latest handover for actual counts/outcomes and the existing generated-hook lint warnings.

`.github/workflows/ci.yml` is configured for validation, Expo compatibility, Doctor, a high/critical dependency audit gate, and web/native JavaScript exports. The 13 December main run passed validation but stopped at compatibility, skipping later gates. See [readiness](PRODUCTION_READINESS.md) for dated evidence rather than assuming the workflow is green.

`app.json` configures a single-page web export and generated native projects. `public/_redirects` and `_headers` provide SPA fallback and host headers. There is no web service worker. `eas.json` defines preview/production profiles; final native identifiers, signing and device validation remain owner-dependent release work.

`.easignore` replaces Git ignore rules for EAS uploads. Raw manuals, archive folders and local tooling are excluded, but the local SNA JSON exclusion is missing (ENG-002). The owner-supplied `data/Demo-Mock/` package is already tracked at `8980ac8` and requires rights/privacy/build-scope review before distribution/upload. The development selection gate does not prove source assets are absent from a bundle. No cloud build or upload is part of this assignment. Local JavaScript export is distinct from native compilation, signing, device tests and store publication.
