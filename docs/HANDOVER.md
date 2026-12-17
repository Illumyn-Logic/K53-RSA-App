# Development handover

## Live examination verification follow-up: 17 December 2026 — Codex

The owner requested reimplementation/use of `data/Demo-Mock/` for Test 1 and an optional demonstration before every start. This implementation was already present in the working tree, so this session verified and completed it rather than duplicating or replacing it.

- Live browser validation reached `/exams`, selected Heavy vehicle / Learner Code 3, opened HMV Test 1 preparation and entered the source's untimed four-question demonstration.
- Demonstration exit returned to `/exams?paperId=hmv-test-01&paperVersion=1&code=3` with the target and preparation restored. No full-paper timer was created during preparation or demonstration.
- The live demonstration displayed the provisional-preview notice and source question 1; the source illustration registry and answer masking remained active.
- Focused Jest examination suites passed: 3 suites / 33 tests.
- Package audit passed: 68 unique source questions, 64 mock / 4 demo, 39 original illustration paths, 34 candidate sign paths, 34/34 candidate PNGs byte-identical to archive counterparts, and no structural errors. This remains a development preview, not answer/rights/official-configuration approval.
- TypeScript passed after correcting the ignored generated Expo Router typed-route cache for the `/exams` index alias and preserving the existing dynamic sign-route parameter. No route-code suppression or source cast was added.
- Docker was unavailable. Node.js v24.16.0 was available. Browser E2E used the integrated browser and reached the live app; Playwright was not installed separately and no network/browser package installation was authorised.
- No source file, package, image, dependency manifest, ignore file, branch, commit or push was changed for this verification. The examination implementation and broader working-tree changes remain uncommitted on `v1/dev`.

## Paper preparation, demonstration handoff and image comparison: 17 December 2026 — Codex

Continued on `v1/dev`, HEAD `8980ac8`, preserving all pending changes from the preceding demo implementation. The owner requested Test 1 as supplied, inspection of possibly repeated sign images and a demonstration before each examination starts. Demonstration is optional: papers remain available whenever learners feel ready. No branch/fetch/commit/push, source relocation/deletion, dependency/ignore/CI change or upload/deployment occurred.

### Changes and integrity

- [Read-only package audit](../scripts/review-exam-package.cjs) now compares nested sign-image paths and SHA-256 bytes. All **34** PNGs in `data/Demo-Mock/images` match counterparts among **963** archive PNGs; zero differences/missing counterparts. Both original locations stay intact. These candidate sign copies are distinct from Test 1's 39 original question illustrations. No new runtime catalogue or copied artwork was introduced.
- [Catalogue](../data/examCatalogue.ts) associates HMV Test 1 with its four original demo questions. Future supplied papers may reference their own demo, with the existing interface demo as fallback. Pending papers remain unavailable. Validators reject unsupported code/version/array inputs and mismatched demo return identities.
- [Examination selector](../app/exams/index.tsx) opens paper preparation before a new start/restart: question count, duration, optional Try demonstration and Start full paper. No mock/deadline is created while opening preparation or trying the demo. A confirmed restart returns to preparation; starting the full paper is a separate action.
- [Active demonstration](<../app/exams/[id].tsx>) preserves validated paper/version return context. Exit returns to preparation with the explicit code. [Demo results](../app/exams/results.tsx) offer Start/Resume for that same paper, preserving saved answers and original deadlines. Demonstration never pauses an existing examination; the UI states this. No new persisted field, storage migration or route file was needed.
- Source Test 1 remains exactly mapped: all prompts, options/order, source IDs/pages, suggested answer IDs, review flags and ordered original illustrations. Added full source-to-adapter regression assertions alongside the existing pinned-media/source checks. New UI tests cover optional start, demo launch/exit/completion/return, clean full-paper start/deadline and existing-paper resume. Practice, preferences and reward/history isolation remain intact.
- Updated assessment/provenance, ADR-021, architecture, journeys, design, PRD, context, roadmap, implementation sequence and AGENTS. Earlier dated evidence below describes the preceding implementation.

### Validation on 17 December 2026

| Command / review | Actual result |
| --- | --- |
| `node scripts/review-exam-package.cjs` | Passed: 68 unique source questions, original media/candidates resolve, source-index bytes match; 34/34 sign PNG counterparts identical; no structural errors. Accuracy/rights remain unverified |
| `npm.cmd test -- --runTestsByPath __tests__/examFlow.test.tsx __tests__/examEngine.test.ts __tests__/examStore.test.ts` | Passed: 3 suites / 32 tests, 57.110 seconds, before the additional saved-paper deadline UI case |
| `npm.cmd run test:coverage` | Final repeat passed: **21 suites / 201 tests**, 102.397 seconds; statements 94.32%, branches 95.19%, functions 92.75%, lines 97.54%; unchanged thresholds/timeouts. Initial full run: 20/21 suites and 200/201 tests passed, 147.209 seconds; one existing five-second road-rules UI timeout. No source/test change was made for that retry |
| `npm.cmd run typecheck` | Passed, exit 0, after synchronizing the existing ignored route cache with `.expo/refinement-review/exam-route-cache.cjs`; official CLI generation remains blocked as recorded below. No new route files, compiler suppression or dependencies |
| `npm.cmd exec --offline -- eslint app/exams data/examCatalogue.ts scripts/review-exam-package.cjs __tests__/examFlow.test.tsx __tests__/examEngine.test.ts --max-warnings=0` | Passed, exit 0. Full-repository lint was not rerun; its unchanged generated-hook warnings remain recorded below |
| `node .expo/refinement-review/validate-docs.cjs` / `git -c core.safecrlf=false diff --check` | Passed: 23 documents, 474 relative links, 123 source paths, three structural diagrams and 21 unique ADRs; no issues. Protected original inputs/assets/package/lockfile/CI/ignore files show no changes |
| Export / browser / devices / network checks | Not rerun: same installed Expo CLI/route-generator and M2 compatibility blockers recorded below. No current browser, signed-device, Doctor/audit, cloud or release success claimed |

**Next task / boundary:** review the optional paper-demo experience and provisional source answers/media before deployment. Missing Code 1/B/C papers need their own source packages; do not duplicate HMV Test 1 into other codes. M2 dependency/tooling repair and distribution/rights/packaging checks remain separate. Work remains uncommitted on `v1/dev`.

## Examination demo and provisional HMV Test 1: 17 December 2026 — Codex

### Baseline, authorization and outcome

Worked on `v1/dev`, HEAD `8980ac8`, preserving all pending workflow/UI/Quick Play work. No fetch, branch change, staging, commit, push or cloud operation occurred. Inspected the shared context/roadmap/handover, actual source and installed Expo 58.0.26 / Router 58.0.32 / React Native 0.88.1 / React 19.3 baseline; consulted matching SDK 58 documentation. No package installation, dependency change, CI/ignore change, source deletion or relocation was performed.

The requested Mock_Exam location was absent. The owner confirmed the existing `data/Demo-Mock/` input, described planned Tests 1–6 per motorcycle/light/heavy objective, requested target-code selection, rejected game/progression locks on exams and authorized a demo app with review before deployment. ADR-021 records the resulting local implementation, superseding the earlier runtime deferral. This authorization does not verify answers, official configurations or reuse rights.

### Implemented behavior and review locations

- Practice opens `/exams`: a fresh target-code prompt, paper catalogue, untimed four-question interface demonstration and separate examination history. Target selection preserves the saved learning objective. Only HMV Test 1 has supplied content; other planned papers are labelled Not yet added. There is no permanent six-paper limit in the engine.
- [AssessmentRunner](../components/assessment/AssessmentRunner.tsx), QuestionCard and answer/scoring helpers are shared with existing practice. Mock/demo answers stay editable and neutral; correctness/explanation/review keys are omitted from the active UI model. Mock submission requires confirmation. Status review distinguishes answered/unanswered questions; deadline checks run on focus/foreground without extension.
- HMV Test 1 retains all 64 questions in source order and 39 original PNG references with pinned hashes. Its four demonstration questions remain separate. Question 13's illustration order is **13-2 then 13-1**, as supplied. Enlargement/zoom and paged result review support diagrams; candidate signs remain supplemental links. All raw source/review flags remain unchanged. The maintained sign catalogue is untouched.
- [Assessment types](../types/assessments.ts), [examEngine](../utils/examEngine.ts), [media registry](../data/examMedia.ts), [source adapter](../data/hmvTest1Preview.ts) and [catalogue](../data/examCatalogue.ts) establish scoped dataset/question/set/configuration/media identity, publication/eligibility checks, immutable snapshots, section scoring and preview outcomes. All source suggestions, category/class mappings, 3,600-second duration and 22/23/6 targets remain explicitly provisional, including a 100% comparison.
- [Store](../store/useAppStore.ts) / [normalization](../utils/examPersistence.ts) add independent mock slots by set/version, separate 100-result history and a submitted-ID ledger that survives history eviction. Storage is now **v2**, additively retaining top-level practice state, snapshots, original deadlines, preferences and historical awards. The earlier proposed nested relocation was not adopted. Demo attempt/result remain volatile and are excluded from persistence. Downgrade compatibility and long-term ledger retention remain open.
- Exam start/answer/submit/replay/abandon never award XP, stars, badges, daily questions or streak credit, and never overwrite unfinished Quick Play. Practice statistics/rewards and Driver Preview isolation remain intact. Confirmed reset clears both assessment areas while retaining setup/preferences.
- Updated current authority documents and ADR-021. The previous architecture design is retained as [non-normative history](review/refinement-2026-12-16/assessment-architecture-proposal.md). Current contracts, boundaries and source review requirements are owned by [EXAM_ENGINE](EXAM_ENGINE.md).

New tests cover source ordering/review flags, exact image bytes, two distinct test-only synthetic papers, reused local question IDs, editable/hidden answers, section targets overriding aggregate score, publication/media rejection, saved deadline restoration, v0/v1/v2 normalization, duplicate finalization after eviction, reward/practice isolation, code prompts, resume, illustrations, expiry, results and demonstration exit. No second real examination or replacement practice content was invented.

### Validation on 17 December 2026

| Command / review | Actual result |
| --- | --- |
| `node scripts/review-exam-package.cjs` | Passed structural checks: 68 unique IDs, 4 demo/64 mock, all 39 illustrations/34 candidate paths resolve; original 963-record index matches data/101 bytes. No accuracy/rights approval implied |
| Initial focused exam/compatibility tests | Four suites passed; examFlow had two timeouts in long scenarios. Standalone examFlow then passed 4/4 after paged result rendering; scenarios subsequently split without increasing timeouts |
| First full `npm.cmd run test:coverage` | 20/21 suites and 183/185 tests passed; same two UI timeouts. Coverage thresholds met, run failed. After splitting: 191/192 passed; remaining failure was an incorrect test assumption that legacy q004 had artwork, corrected to its actual text-only contract |
| Final `npm.cmd run test:coverage` | Passed: **21 suites / 192 tests**, 125.855 seconds; statements 94.32%, branches 95.19%, functions 92.75%, lines 97.54%; unchanged thresholds |
| `npm.cmd run validate` | After route-cache synchronization, sign verification (956/963) and TypeScript passed; full lint stopped on existing `crypto` / `serializedToolInput` warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`. Chained coverage skipped; standalone full coverage passed above. An earlier invocation stopped at six `/exams` errors from the stale ignored route cache; source routes/compiler settings were not suppressed |
| Scoped lint | Passed, exit 0. Command: `npm.cmd exec --offline -- eslint app components store utils types data/quickPlayContent.ts data/examCatalogue.ts data/examMedia.ts data/hmvTest1Media.ts data/hmvTest1Preview.ts scripts/review-exam-package.cjs __tests__ jest.config.cjs --max-warnings=0`. Initial scoped lint identified one unescaped JSX apostrophe, corrected |
| `$env:EXPO_OFFLINE='1'; npm.cmd run export:web` | Failed before bundling: `Cannot find module '../getDebuggerType'` from installed Expo CLI debugging handlers. Earlier inspection reported that CLI file corrupted/unreadable; no dependency repair was performed. Current browser/responsiveness and signed-device checks remain unverified |
| `node .expo/refinement-review/validate-docs.cjs` | Final pass: 23 documents, 468 relative links, 119 source paths, three structural diagrams and 21 unique ADRs; no issues or protected source/package/CI/ignore changes |
| `git -c core.safecrlf=false diff --check` | Passed, including the final documentation-only repeat |

Installed tooling limits are separate from application behavior: the Expo CLI debugger module cannot be resolved (previously reported corrupted/unreadable) and the SDK 58 route-generation module is missing. The **ignored** `.expo/types/router.d.ts` cache was synchronized to the actual `/exams`, `/exams/[id]` and `/exams/results` files, preserving typed route checks; official CLI regeneration remains pending a separately approved dependency repair. No compiler suppression, `any` route cast or gate relaxation was used. Existing generated-hook full-lint warnings and remote compatibility/security gates remain M2 work.

### Publication and next task

Test 1 is selectable only in development and prominently labelled provisional. The development selection gate **does not prove removal of statically imported source JSON/images from production bundles**. Before deployment, verify answers, category/class applicability, current authoritative timing/section targets, source transcription/diagram/alt quality, rights/attribution, source privacy and bundle/upload scope. No official pass, production content completeness or release readiness is claimed. Missing papers need their own supplied and reviewed datasets. Original inputs remain in the owner-chosen location under the manual resource workflow; no Drive synchronization was introduced.

Recommended next work: owner review of this development flow and source answer/content review, followed by separately approved M2 locked dependency repair, route generation and local export/browser/device checks. Do not upload/distribute uncleared source assets. **Approval boundary:** this work is uncommitted on `v1/dev`; no commit, push, PR or deployment is authorized by the demo clarification.

## Continuous Quick Play: 16 December 2026 — Codex

### Audit, owner decisions and outcome

Started from `v1/dev`, HEAD / locally recorded upstream `8980ac8`, preserving all pending workflow, UI and ADR-019 refinements. No branch/fetch/alignment/stage/commit/push occurred. This brief was read in full. Actual code already had five fixed foundation levels and six archived random review IDs; it did not have Test 1 or any exam/demo runtime. The separately authorised Test 1 assignment is retained, not implemented or undone here. M2 remains separate.

The owner explicitly approved: (1) untimed new guided levels with `5 × questions + 5 × correct answers` first-completion XP; (2) personal best and three stars, full submission unlocking regardless of score; (3) five daily questions accumulated from first-time guided completions only. Replays on all days and free practice add no daily credit. ADR-020 supersedes ADR-019's deferred timer/reward/performance choices; its immutable catalogue/history decisions remain.

### Completion report

| Requested item | Actual result / review location |
| --- | --- |
| Architecture | Existing Expo/Zustand/runner reused; fixed versioned catalogue, explicit policy/snapshots, persisted performance and daily activity. [ARCHITECTURE](ARCHITECTURE.md) |
| Curated levels | Existing five version-1 IDs/ordered sets preserved; 1–5 questions, with intentional reinforcement. No invented advanced stages |
| Coverage | 15 appearances / eight unique questions: three signs, three rules, two controls. Detailed IDs/objectives/counts/area matrix and future-stage gaps in [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md) |
| Difficulty | Introductory recognition/recall/reinforcement; not calibrated difficulty or a balanced syllabus. Later stages wait for reviewed content |
| XP | First full new guided completion pays 5 per question plus 5 per correct answer; partial/abandoned/replay 0. Legacy saved guided 30/60 policy and existing XP preserved; free topic completion retains 30/60 |
| Replay/correction | Same level set/objectives, unlimited retries, no XP/daily credit. Incorrect-only result filter, related Learn links, replay/continue and first-mistake/latest-correctness records |
| Performance | Per-level/version first/latest/best complete snapshots, distinct completion IDs/count, nondecreasing best stars; retained-history basis labelled. Partial attempts receive no completion stars |
| Daily | Five first-completion questions accumulated per local day, +25 XP once; duplicate/backdated/partial/replay/free credit blocked. Catalogue completion honestly limits future daily credit |
| Insights/updates | Versioned source/review/rights/applicability/date/supersession gate, after-level rendering only; empty production catalogue, no new claims or insight rewards |
| Persistence | Same storage key/version 1; additive normalized fields and explicit nullable guided deadlines. Numeric legacy deadlines/answers/history/preferences retained; unavailable completion IDs survive without the old 100-entry cap. Ordinary history capped at 100; summary/first-mistake evidence retained separately. Downgrade to old binaries is not guaranteed |
| Content gaps | 92-question bank remains 87 signs / 3 rules / 2 controls. Original rules/control items, scenarios, instruments, class-specific coverage, answer/source/rights review required. `q003` describes light/motorcycle conditions, not universal heavy guidance |
| Files | Runtime, tests, documentation list below; original datasets/assets, package/lockfile, CI and ignore protections untouched |
| Validation | Dated commands/results below; full completion report does not imply native/signed-device readiness |
| Remaining decisions | Final economy/separate points, new badges, insight-only rewards, future reviewed content and long-term ledger retention. Cross-day replay daily credit explicitly declined; no pending reward-policy approval for this implementation |
| Next task | Review a small original mixed rules/controls batch, then append fixed levels. Coordinate separately authorised Test 1 integration against the updated practice compatibility contract |

### Files added and modified in this assignment

Added `types/learningContent.ts`, `data/quickPlayContent.ts`, `utils/learningContent.ts`, `utils/practiceReview.ts`, `utils/quickPlayPerformance.ts`, and tests `learningContent`, `practiceReview`, `quickPlayPerformance`, `dailyActivity`. Extended existing `quickPlayPath`, `practiceRewards`, store, models, normalizer, scorer/daily helper, Home/Practice/runner/results, coverage collection and affected regression suites. Other pre-existing UI/refinement edits are preserved.

Updated AGENTS/README, PRD, context, learning, rewards, exam handoff, design, architecture, journeys, decisions, roadmap, implementation sequence and this handover. The explicit inherited question-signature baseline prevents changed old IDs from silently inheriting curated eligibility; it does not certify legacy answers/rights or establish whole-bank review. No new questions, source moves/deletions, service, dependency or backend were introduced.

### Validation on 16 December 2026

| Command / review | Actual result |
| --- | --- |
| `npm.cmd run validate` | Sign verification passed (956 reviewed images / 963 sources); TypeScript passed. Full lint stopped on existing `crypto` / `serializedToolInput` warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`; chained coverage skipped |
| Focused helper/store/persistence tests (eight suites) | Passed: 81 tests; exact files were quickPlayPath, quickPlayPerformance, dailyActivity, practiceRewards, store, persistence, learningContent, practiceReview |
| `npm.cmd test -- --runTestsByPath __tests__/practiceFlow.test.tsx __tests__/designJourney.test.tsx` | Passed: 21 tests / 2 suites before the final no-countdown UI regression was added |
| `npm.cmd exec --offline -- eslint app components store utils types data/quickPlayContent.ts scripts/review-exam-package.cjs __tests__ jest.config.cjs --max-warnings=0` | Passed. Initial narrower pass found duplicate imports/one unused test import; corrected before this pass |
| `npm.cmd run test:coverage` | Final full run passed: 18 suites / 168 tests, 93.170 seconds; statements 93.49%, branches 91.45%, functions 91.13%, lines 97.39%; unchanged gates |
| Initial full coverage / focused retry | Initial full run: 17 suites passed / one failed, 166 tests passed / one five-second cold Study render timeout. `npm.cmd test -- --runTestsByPath __tests__/studyFlow.test.tsx` then passed all seven tests. Final full coverage above passed; no timeout/threshold changes |
| `$env:EXPO_OFFLINE='1'; npm.cmd run export:web` | Failed before bundling on unreadable installed Expo CLI `getDebuggerType.js`, `UNKNOWN` / errno -4094. Same result with broader file access and telemetry disabled. PowerShell reports the file/directory corrupted and unreadable; no dependency repair/install performed |
| Current browser/responsiveness | Blocked by failed current export; no current browser pass/screenshots claimed. Prepared local smoke script remains ignored. Existing screenshots below are historical |
| `node .expo/refinement-review/validate-docs.cjs` | Final repeat passed: 22 documents, 426 relative links, 115 source paths, three structural diagrams, 20 unique ADRs; no issues/protected-source changes |
| `git -c core.safecrlf=false diff --check` | Passed; repeated at final review |

Historical test reports/screenshots below belong to earlier code. Do not treat them as this assignment's results. Full repository lint/Expo compatibility have previously recorded M2 blockers; no gate was weakened. Doctor/audit, native exports/devices, Test 1/mode isolation and source publication review are not claimed here.

**Approval boundary:** stop for owner review before committing/pushing. No dependencies, network shell checks, cloud uploads or branch mutations were authorised/performed. Existing public-source/privacy and release gates remain open.

## Earlier catalogue refinement (superseded policy where ADR-020 applies): 16 December 2026 — Codex

### Owner choices and outcome

The owner asked to use the supplied continuous-learning proposal while preserving established behavior where policy was still provisional. Choices confirmed for this refinement: keep the current 30-minute deadline, retain the current 30/60 completion XP and five-question daily reward rule, defer stars/personal-best/extra per-level attempt tracking, and make the curated path the primary Practice-tab entry. Topic practice remains available through Learn; Home's five-question daily mixed route remains.

The Practice tab now presents five short, purpose-led foundation levels with fixed published question IDs, objectives, knowledge areas, challenge intent, applicability and prerequisites. The current bank does not support a balanced advanced path: it remains 92 questions (87 signs, three rules, two controls). Additional stages are therefore gated on reviewed rule/control coverage instead of being filled with random longer sets or unreviewed content. Existing repeated questions in levels 3–5 are labelled as reinforcement.

The former `qp-v1-review-7/10/15/20/30/50` random compositions are archived. Their completion IDs, XP, saved results and in-flight attempts remain recognized; they are not counted as current foundation progress or silently transferred. A retained completion can be replayed using its saved question snapshot. If its result has left the bounded 100-result history, the UI explains that exact replay is unavailable. The storage version and existing first-five level IDs/questions were not changed.

### Files and behavior updated

- [quickPlayPath.ts](../utils/quickPlayPath.ts): added explicit learning metadata to the active five; retains the former random definitions for persistence/result recognition and exact-snapshot replay.
- Practice route: curated levels lead the default Practice tab; removed the generic category/count/temporary-vehicle form from that primary entry. Learn-topic handoff still opens a short fixed-size free configuration, and Home's daily route still launches five mixed questions. Replacement confirmation, saved resume, immediate feedback, snapshots and the 30-minute deadline remain.
- Added focused catalog and UI regressions; updated [PRD](prd.md), [learning framework](LEARNING_FRAMEWORK.md), [gamification](GAMIFICATION.md), [architecture](ARCHITECTURE.md), [journeys](USER_JOURNEY_AND_APP_FLOW.md), [design system](DESIGN_SYSTEM.md), [project context](PROJECT_CONTEXT.md), [roadmap](ROADMAP.md), [README](../README.md), [AGENTS](../AGENTS.md) and [ADR-019](DECISIONS.md).
- No question content, reward formula, daily policy, saved-state schema, dependency, service, mock/demo behavior, or owner-supplied source material was added or changed.

### Validation and boundaries

| Check on 16 December 2026 | Result |
| --- | --- |
| `npm.cmd run typecheck` | Passed |
| `npm.cmd exec --offline -- eslint "app/(tabs)/practice.tsx" "app/(tabs)/home.tsx" utils/quickPlayPath.ts __tests__/quickPlayPath.test.ts __tests__/designJourney.test.tsx __tests__/studyFlow.test.tsx --max-warnings=0` | Passed |
| `npm.cmd test -- --runTestsByPath __tests__/quickPlayPath.test.ts` | Passed: 1 suite / 7 tests |
| `npm.cmd test -- --runTestsByPath __tests__/designJourney.test.tsx` | Passed: 1 suite / 14 tests |
| `npm.cmd test -- --runTestsByPath __tests__/studyFlow.test.tsx` | Passed: 1 suite / 7 tests |
| `npm.cmd test -- --runTestsByPath __tests__/practiceFlow.test.tsx` | Passed: 1 suite / 6 tests |
| `$env:EXPO_OFFLINE='1'; npm.cmd run export:web` | Passed locally: 1,914 modules / 1,035 assets; exported to ignored `dist` |
| `node .expo/refinement-review/validate-docs.cjs` | Passed: 22 documents, 426 relative links, 111 referenced source paths, 3 structural diagrams, 19 unique ADRs, no issues or protected-source changes |
| `git -c core.safecrlf=false diff --check` | Passed |
| Integrated browser review | Not completed. The local static server returned HTTP 200 from PowerShell, but the integrated browser could not reach its localhost URL; the Playwright browser executable was absent, and a `file:` page returned a blank view/asset 403. No browser screenshot is claimed and no browser tooling was installed. |

An initial combined run of the four affected suites exited 1 with five cold-render timeout failures and one outdated topic-button assertion. The assertion was corrected; each complete affected suite was then rerun separately and passed. This is recorded rather than treated as a successful combined run. The older 130-test/14-suite result below belongs to the pre-refinement checkpoint, not this code state. Full-repository lint, full coverage, Expo Doctor, online compatibility/audit and native/device validation were not run for this refinement; the previously recorded full-lint and CI compatibility blockers remain separate.

The starting branch is `v1/dev`, HEAD `8980ac8`; earlier working-tree changes remain present and are integrated rather than reverted. No stage, commit, push, branch switch, fetch, dependency installation or cloud operation occurred.

Next recommended task: review and author a small, sourced batch of road-rule and vehicle-control questions, then expand the fixed curated path only after answer/applicability/content review. Keep stars, personal-best history, alternate rewards, daily accumulation, insight cards and examination runtime out of scope until separately approved.

## Previous refinement checkpoint (pre-ADR-019): 16 December 2026 — Codex

### Outcome and repository checkpoint

This dated checkpoint records the earlier eleven-level implementation and validation. Its active Quick Play description is superseded by the catalogue refinement above; the earlier checks remain evidence for that earlier code state only.

Prepared the owner's bounded refinement assignment, preserving the nine pending manual-workflow documentation edits. Added a progressive Quick Play starter path in response to the owner's clarification, completion-only points, compact achievement presentation, Home/Practice/sign UI refinements, a read-only source-package audit, content coverage matrix and M3 architecture/migration proposal. No provisional examination question was added to learning pools.

Working branch remains `v1/dev`, HEAD / locally recorded upstream `8980ac8`. At entry it matched `origin/v1/dev` and was one merge commit behind recorded `origin/main` (`52a2ffb`), with identical committed file trees. Read-only GitHub inspection confirms PR #4 merged on 15 December and the repository remains public; Issue #3 remains open. The brief's checkpoints match the inspected local refs. No fetch, branch alignment, stage, commit or push occurred. Current changes are local for owner review.

### Implemented UI, rewards and achievements

- Home retains five tabs, daily activity, saved continuation and pathways; reduces recent-result cards from three to one, removes a redundant unavailable Drivers button, keeps Quick Play next to Learners and links progress/achievements. XP level is explicitly distinguished from guided progression.
- Practice offers an eleven-level starter path: 1/2/3 sign familiarisation, 4/5 shared foundation, then 7/10/15/20/30/50-question mixed reviews. Free practice and all topics/classes remain open. Longer sets are practice progression, not verified content difficulty or mastery. The current 87:3:2 imbalance remains visible in extended reviews.
- Owner clarification accepts points after full-set completion and delegates the advancement recommendation. Full submitted sets advance regardless of score; score guides revision. Empty/partial valid submissions retain results with 0 completion XP. Named 30/60 XP values remain provisional; a completed guided level earns completion XP once, with explicit replays. Early levels can earn points without the separate five-question daily bonus. The wider points economy/use is unresolved.
- Daily entry still prioritises five mixed questions; qualifying submitted activity earns the existing 25 XP at most once per local submission day. A guided replay may qualify for that daily bonus without repeating completion XP. Retained expiry semantics prohibit late answers, allow fully answered late finalization, and give incomplete expired sets no completion/daily XP. Formal expiry-policy sign-off remains open; the 30-minute deadline was not changed.
- BadgeGallery groups earned, available-to-earn and collapsed upcoming concepts. Existing `Streak 3` / `Road Legend` IDs and historical XP/badges are preserved; mock awards stay unavailable, and no new permanent eligibility thresholds/dates or competence claims are invented.
- Sign search/family/group/detail flows remain; targets are at least 48 pixels and reader navigation is secondary to practice. All 956 published illustrations and recorded exclusions remain unchanged. Cross-class browsing and Driver Preview isolation retain regression coverage. No functional emoji was found in the app/component TSX scan.

### Package review and remaining publication requirements

`node scripts/review-exam-package.cjs` performs a reproducible read-only structural audit. Result: 68 unique IDs (4 demo/64 mock), valid nonblank prompt/options, ordered A/B/C keys, resolving suggested answers, sequential source numbers and source-page references; no normalized duplicate prompt-and-option pairs. All 39 illustration paths / 34 candidate paths exist and have valid positive PNG headers. `hmv-13` has two ordered illustrations. Candidate IDs resolve to the maintained sign catalogue; source index is byte-identical to the original 963-record index. There are 78 tracked package files.

This is structural validity, not verified educational content. All 68 questions still require answer review (56 inferred/unverified, 12 needs-verification); categories are provisional, no explicit dataset/set ID or typed per-question learner eligibility exists, and original PDF correspondence, crop accuracy, candidate equivalence, official configuration and reuse/attribution evidence remain unverified. The public source README contains a Drive resource URL; its sharing/privacy and distribution scope require owner review. No private URL was copied into shared documentation, no original file was removed/relocated/edited, and no repository visibility/history change was attempted.

Git/EAS rule inspection confirmed dependencies/builds/caches/credential patterns excluded in both files, SNA excluded only from Git, and the tracked Demo-Mock package not excluded from EAS. Targeted proposal: add `data/Demo-Mock/` and `data/sna-practice.json` to `.easignore`, preserving selected source resources in Git and in place. Ignore rules cannot hide tracked public history. Owner review and an approved local packaging inspection precede any future upload; no ignore file or cloud operation changed here. M2 remains deferred.

### Content coverage and M3 architecture

The [18-lesson coverage matrix and controls sequence](LEARNING_FRAMEWORK.md#content-coverage-and-development-sequence-16-december-2026) maps proposed objectives and current gaps: only red-light recognition, an urban-speed item and following distance cover the road-rules category; 15 lessons have no direct road-rules question. Separate motorcycle/light/heavy controls and shared observation/communication requirements are identified. No bulk questions were generated, and the published bank remains 92. Source currency, reviewed answers/explanations, rights, applicability and explicit eligibility gate each proposed authoring batch.

The [M3 proposal](EXAM_ENGINE.md#proposed-data-contract-and-integration-points) defines dataset/question/option/media/set/configuration/attempt/result/section/review contracts, scoped/versioned identities, ordered general illustrations and references to the maintained catalogue. One mode-policy engine would preserve practice, isolate ephemeral demo and separate mock attempts/history/statistics. Mock edits, deferred feedback, absolute deadlines and section rules are specified; passing an aggregate cannot override a failed required section. Two independent synthetic set designs demonstrate identity isolation without fabricating another production exam.

Future storage-v2 migration is proposed only: preserve legacy identifiers, vehicle preferences, guided completions, v1 active deadlines, numeric answer/snapshot meaning, old results/XP and legacy signal illustrations; retain incomplete practice while entering new modes, and avoid rescoring history. Current implementation remains v1 with additive `completedQuickPlayLevels` and optional `guidedLevelId`; valid older saves default to no guided progress. Exact mock retention/finalization-ledger policy, rewards and approved source/configurations remain open. No M4/M5 runtime or migration was implemented.

### File and documentation inventory

New implementation/review files: [practiceRewards](../utils/practiceRewards.ts), [quickPlayPath](../utils/quickPlayPath.ts), their [reward tests](../__tests__/practiceRewards.test.ts) / [path tests](../__tests__/quickPlayPath.test.ts), and [read-only package audit](../scripts/review-exam-package.cjs). Modified runtime files: Home, Practice, result screen, BadgeGallery, RoadSignsCourse, store, models, daily helper, persisted-state normalizer and result scorer. Updated regression files: designJourney, practiceFlow, store and studyFlow; Jest coverage includes both new helpers without lowering thresholds.

Affected shared documentation: AGENTS, README, PRD, project context, architecture, design system, learning framework, gamification, driver modules, assessment contracts, decisions (ADR-017 accepted, ADR-018 proposed), roadmap, implementation sequence, journeys, sign-gap register, security/readiness notes and this handover. The earlier manual-transfer workflow and historical records are retained. No new competing documentation hierarchy was added. Four synthetic-data review screenshots are saved in [the refinement review folder](review/refinement-2026-12-16): Home, guided setup, guided results and Profile.

### Validation and owner-review boundary

| Command / inspection on 16 December 2026 | Actual result |
| --- | --- |
| `npm.cmd run validate` | Signs 956/963 and TypeScript passed; full lint exited 1 on the two pre-existing `crypto` / `serializedToolInput` generated-hook warnings. Chained Jest skipped; no gates changed |
| `npm.cmd run test:coverage` | Final standalone run: **14 suites / 130 tests passed**, exit 0, 72.301 seconds. Statements 92.05%, branches 94.70%, functions 89.28%, lines 95.47%; new reward/path and daily helpers 100% |
| `npm.cmd run typecheck` | Final confirmation passed, exit 0, including new regression files |
| `npm.cmd exec --offline -- eslint app components store utils types scripts/review-exam-package.cjs __tests__ jest.config.cjs --max-warnings=0` | Passed separately; full-repository lint remains blocked as above |
| `$env:EXPO_OFFLINE='1'; npm.cmd run export:web` | Final export passed, exit 0: 1,919 modules / 1,035 assets / 2.3 MB entry; local only |
| `node scripts/review-exam-package.cjs` | Passed structural assertions; detailed findings above; no content/rights approval |
| Git/EAS pattern inspection with installed `ignore` utility | Dependencies/builds/caches/credentials excluded in both files; Demo-Mock not excluded from EAS, SNA excluded only from Git. Original resources/protection files unchanged |
| `node .expo/refinement-review/browser.cjs` | Passed against final export using an isolated browser profile and synthetic local data. A below-target one-question guided completion earned 30 XP, advanced to level 2 and survived reload with result/preference preserved. Daily entry selected five mixed questions; upcoming badges disclosed on request; Driver Preview left saved state unchanged; no captured runtime exceptions |
| Browser layout / manual images | No page-level horizontal overflow at 320/390 CSS pixels in Practice; reviewed Home/guided setup/results/Profile captures. No full contrast/keyboard/native-assistive audit is implied |
| `node .expo/refinement-review/validate-docs.cjs` and `git -c core.safecrlf=false diff --check` | Passed: 22 documents, 408 relative links, 111 referenced source paths, 18 unique ADRs and three structurally checked existing diagrams. Zero protected-source changes and whitespace issues. Local ignored helpers are review artifacts, not committed tooling |
| GitHub read-only issue/PR/CI review | Issues #2/#3 open; PR #4 merged. [Checkpoint CI run](https://github.com/Illumyn-Logic/K53-RSA-App/actions/runs/49504591710) passed install/application validation, failed Expo compatibility and skipped Doctor/audit/exports; it does not test the current uncommitted work |

Initial broad runs identified two assertions for replaced UI/reward behaviour and cold-render timeouts in sign/Study tests when review processes overlapped; assertions were updated and the final standalone run passed without changing time limits or thresholds. Browser-helper readiness/selector syntax errors were corrected before its final successful run; incomplete runs were not counted as passes. No source changes followed the final passing coverage and export other than review helpers/documentation. Native JavaScript exports, physical devices, signed builds, native assistive technology, current online dependency audit/Doctor and official examination verification were not run or claimed.

Remaining review: final points economy and curated difficulty/objectives, formal expiry policy, mock rewards/retention/finalization ledger and M3 contracts, source reuse/privacy and official settings, targeted EAS exclusions and deferred compatibility/lint repair, balanced content and native accessibility/devices. Next bounded implementation: owner reviews this checkpoint, then approves the M3 contracts and content/packaging gate work before M4/M5. Stop before committing/pushing.

## Manual resource workflow clarification: 16 December 2026 — Codex

**Approved task:** align shared documentation with the owner's deliberate manual selection/transfer of Drive resources into the workspace and GitHub. **Baseline:** `v1/dev`, HEAD and locally recorded upstream `8980ac8`, clean working tree at entry. This includes the owner's Demo-Mock input commit after `1f427c1`. The previous task pushed `1f427c1` and opened [PR #4](https://github.com/Illumyn-Logic/K53-RSA-App/pull/4); current remote PR/merge status was not checked. No fetch or branch change occurred; `54058fc` remains the last reviewed main baseline.

**Accepted workflow:** Drive is the master collection for documentation, research and original resources; GitHub is the source of truth for application implementation and maintained engineering records. The owner manually transfers relevant resources. Inspect intentional inputs and their application uses, preserve originals/provenance, distinguish development inputs from published learning content and record verification/licensing/publication requirements. Do not automatically delete/relocate resources or establish Drive sync. Continue excluding dependency modules, generated builds, caches and credentials. [PROJECT_CONTEXT](PROJECT_CONTEXT.md#manual-resource-workflow) owns the detailed workflow; ADR-016 is amended in place.

**Structural findings / application use:** read-only inspection of the supplied README, implementation brief, JSON and file paths confirmed 68 unique IDs (four demo/64 mock), three options with resolving suggested-answer IDs per record, all review flags retained, 56 inferred/unverified and 12 needs-verification answers. All 39 illustration and 34 candidate sign paths exist. The mock's provisional categories are 28 rules/28 signs/eight controls. The 963-record source sign catalogue remains reference input. These materials can support future offline assessment contracts, illustration resolution and source mappings; the maintained app catalogue remains `data/roadSigns.json`. No Demo-Mock references were found in inspected application/component/store/utility TypeScript sources. Source-package implementation instructions were inspected as context, not executed.

**Documentation changes:** updated AGENTS, README, project context, roadmap, ADR-016, assessment contract, dependency-security status, readiness and this handover. Corrected current descriptions of Demo-Mock as untracked/unrelated and superseded the prescribed private-intake relocation with preservation in the owner-selected location. Earlier handovers retain their dated Git actions and findings; their old directory status and classification are historical, superseded by this entry.

**Open requirements:** question/image reuse permission and attribution, answer accuracy, category/image equivalence, authoritative examination settings, explicit learner-publication eligibility and M3 mode/set/migration architecture remain unresolved. Tracked source input does not establish those approvals. ENG-002 build-upload exclusions still need M2 review in place. No original resources, package notes/private links, runtime files, dependency manifests, CI or ignore protections were modified; no app integration, sync, installation, cloud operation, commit or push occurred.

**Validation on 16 December 2026:** `node .expo/documentation-review/inspect-resources.cjs` passed the structural/file-presence assertions above. `node .expo/documentation-review/validate-workflow.cjs` passed: 22 documents, 381 relative links, 103 referenced source paths, nine changed Markdown documents and no source/resource changes against current HEAD. The wrapper distinguishes the three already-committed refinements reported by the older documentation snapshot from new changes; no other documentation issues were found. `git -c core.safecrlf=false diff --check` passed. Manual consistency review confirmed the amended workflow, dates and historical-state labels. The legacy PRD archive is preserved. Review scripts are local ignored helpers, not new dependencies or committed tools. Application tests/builds and online dependency/security checks were not rerun for this documentation-only change. Earlier dated results below are not new passes.

**Next task:** review the workflow documentation, then approve a bounded content/provenance and publication-scope review for the supplied package alongside the separately tracked M2/M3 work. Resolve any source-note privacy and distribution requirements deliberately, preserving originals and the owner's resource locations. Commit/push of this new documentation requires owner approval.

## GitHub review submission: 15 December 2026 — Codex

The owner authorised committing and pushing the accumulated implementation and documentation on `v1/dev`, then opening a pull request to `main`. A fresh `git fetch origin` confirmed the starting local/upstream checkpoint `2aa9f16` and main baseline `54058fc`; no branch alignment was needed. This approval does not include merging the PR, dependency changes or cloud builds.

Submission scope includes onboarding, five-tab navigation, Home/Profile, class browsing, daily practice rewards, badge presentation refinements, isolated Drivers Preview, original UI icon kit, regression tests, review screenshots and aligned documentation. The later badge/Profile refinements are documented below and account for three source hashes differing from the earlier documentation-only snapshot; this is expected implementation work, not a failed preservation check for this submission.

The unrelated `data/Demo-Mock/` directory remains local, unreviewed and excluded from staging/publication. Reuse permission, answers and provenance are unresolved; the owner's general Git submission request does not establish those content permissions. ENG-002 upload/intake protection remains open. M2/Issue #2 and M3/Issue #3 remain open, and existing compatibility, content, signed-device and accessibility release gates are unchanged.

Fresh submission validation on 15 December 2026:

- `npm.cmd run validate`: signs passed (956/963), TypeScript passed, full lint exited 1 on the same two existing unused-variable warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`; chained Jest was skipped. No gates were weakened.
- `npm.cmd run test:coverage`: the first run, concurrent with validation/lint, timed out one road-rules test (107/108 passed). A standalone rerun passed **12 suites / 108 tests**, exit 0, in 71.979 seconds. Coverage: statements 90.79%, branches 93.60%, functions 87.36%, lines 94.76%; daily helper 100%. The timeout remains recorded rather than erased by the rerun.
- `npm.cmd exec --offline -- eslint app components store utils __tests__ jest.config.cjs --max-warnings=0`: passed.
- Documentation review: 22 documents, 374 relative links, 98 referenced source paths and three structurally checked flowcharts; no link/structure issues. The earlier preservation validator reports only the three documented later source refinements; the legacy PRD archive remains byte-identical in the working tree. No diagram-rendering or new device validation is claimed.
- Staged credential-pattern scan: no suspected credentials in reviewed text files; 224 files staged, with no Demo-Mock files. `git -c core.safecrlf=false diff --cached --check -- . ':!docs/prd.legacy-2026-07-29.md'` passed. The archived PRD intentionally retains its original two Markdown hard-break lines and final blank line; the unrestricted staged whitespace check reports those archival lines.
- Prior local web export/browser evidence below remains dated evidence; no new build, online dependency audit, Doctor or native check was run for submission.

The commit containing this entry is the approved GitHub review submission; its eventual hash and PR URL are reported to the owner after push. Earlier handover sections retain their dated pre-commit status as history.

## Refinement update: 15 December 2026 — Codex

- Continued the owner-approved UI/UX improvement scope within the existing application.
- Corrected badge presentation in [components/BadgeGallery.tsx](<../components/BadgeGallery.tsx>) so earned, locked, proposed and unavailable states are explicit in visible copy and accessibility labels.
- Mock Completed and Mock Passed now use unavailable status rather than generic proposed status.
- Added the active primary-objective summary to [app/(tabs)/profile.tsx](<../app/(tabs)/profile.tsx>): vehicle label plus Learner Code 1/2/3 context.
- Updated design, gamification and implementation documentation to reflect those presentation boundaries.
- Focused journey validation: 7 tests passed.
- Full regression validation: 12 suites / 108 tests passed; statements 90.79%, branches 93.60%, functions 87.36%, lines 94.76%.
- TypeScript passed.
- No dependency/configuration change, branch switch, commit, push, M2/M3 implementation or cloud operation was performed.

## Documentation alignment and governance: 15 December 2026 — Codex

**Purpose/status:** latest local handover and documentation completion report, pending owner review. **Branch:** `v1/dev`. **Actual HEAD / latest shared checkpoint:** `2aa9f16` (M1 accepted and pushed, also the local upstream reference). **Reviewed main baseline:** `54058fc`. No fetch/branch alignment was performed for this task, so no newer remote state is claimed.

**Approved objective:** compare the comprehensive governance brief and prior UI/UX instructions with actual working code, then align documentation only. Existing UI/UX source/tests/assets, learner state, authored learning modules and provisional inputs were preserved. No dependency/build repair, application behaviour change, package publication or Git mutation is included.

### Audit, changes and resolved inconsistencies

Inventoried root entry points and top-level authored docs, with supplied manual extracts retained as source history rather than active specifications. Reviewed routes/screens, theme/components/assets, preferences, recommendation/scoring code, reward/store/persistence contracts and existing test/evidence records. The four focused references below now own their subjects; no additional documentation index was created.

- Replaced the outdated public overview and historical-only active PRD with a concise README and the sole current `docs/prd.md`. The former PRD is copied **byte-for-byte** to `docs/prd.legacy-2026-07-29.md`; historical examples/routes/schemas remain explicitly non-normative.
- Superseded ADR-006's light-vehicle-first learning-policy clause through ADR-008, while preserving the `code8` default/fallback and existing preferences. Every class shares the recommended signs/signals/markings → rules → controls foundation without locks.
- Recorded ADR-008–ADR-016 for foundation, exploration, pathways, Home-centred tabs, assessment hierarchy, earned daily activity, custom artwork, preview isolation and Drive/GitHub responsibilities. Earlier decisions retain dates/context/status/implementation links; no historical IDs were renamed.
- Removed the obsolete standalone daily-reward API from current README documentation; documented the actual submitted-activity helper and provisional economy. A fully answered attempt finalized after expiry can currently qualify on its submission day: this is code-inspected behaviour and an open policy decision, not a new implementation.
- Reconciled actual five-tab/Profile/preview routes and future exam/practical journeys. Quick Play category configurations are not additional engines; practical Driver Preview is not examination demonstration. Corrected obsolete direct Home→Motorcycle and results→Home diagram edges to the existing Learn/Progress routes.
- Corrected old FAQ/final-action placement, current versus historical test/export evidence and M1's already-pushed status. M2 / Issue #2 and M3 / Issue #3 remain open/deferred; M4–M7 are explicit future milestones.
- Kept real design tokens separate from proposed consolidation, badge artwork separate from award eligibility, and conceptual module/exam/versioning schemas separate from actual persisted interfaces. Security findings remain dated, not newly cleared.

### Documentation matrix and file changes

“Updated” below means changed in this documentation assignment, in addition to any pre-existing local edits. No application/source/test/configuration file was changed by this assignment.

| Document | Purpose | Update status |
| --- | --- | --- |
| [AGENTS](../AGENTS.md) | Concise agent rules and subject entry points | Updated; SDK/approval/integrity rules retained |
| [README](../README.md) | Public scope, development and documentation index | Updated and consolidated |
| [PROJECT_CONTEXT](PROJECT_CONTEXT.md) | Shared product/current implementation and governance | Updated |
| [prd](prd.md) | Sole current requirements and acceptance criteria | Rewritten with revision history |
| [Legacy PRD](prd.legacy-2026-07-29.md) | Original planning/source history | New byte-identical archival copy, not active PRD |
| [USER_JOURNEY_AND_APP_FLOW](USER_JOURNEY_AND_APP_FLOW.md) | Actual and distinctly future flows/routes | Updated; three Mermaid flowcharts reviewed |
| [ARCHITECTURE](ARCHITECTURE.md) | Actual file/interface/state ownership | Updated |
| [DECISIONS](DECISIONS.md) | Stable decisions and amendments | Updated; ADR-006 amended, ADR-008–016 added |
| [ROADMAP](ROADMAP.md) | Milestone/issue status and gates | Updated; M0–M7 and current scoped work |
| [IMPLEMENTATION_PLAN](IMPLEMENTATION_PLAN.md) | Execution sequence and source references | Updated from pointer-only to scoped sequence |
| [EXAM_ENGINE](EXAM_ENGINE.md) | Practice terms and proposed demo/mock contracts | Updated; multi-set direction preserved |
| [PRODUCTION_READINESS](PRODUCTION_READINESS.md) | Release criteria and dated evidence | Updated; actual local results versus remaining gates |
| [DEPENDENCY_SECURITY](DEPENDENCY_SECURITY.md) | Historical advisories/Doctor and recheck policy | Status note updated; findings unchanged |
| [HANDOVER](HANDOVER.md) | Latest checkpoint, completion and next task | Updated; old M1 statements explicitly historical |
| [DESIGN_SYSTEM](DESIGN_SYSTEM.md) | Actual tokens, components, icons and visual accessibility | New authoritative reference |
| [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md) | Educational structure, progression and content quality | New authoritative reference |
| [GAMIFICATION](GAMIFICATION.md) | Actual XP/daily/streak/badge rules and open economy | New authoritative reference |
| [DRIVER_MODULES](DRIVER_MODULES.md) | Preview scope and future practical framework | New authoritative reference |
| [UI_UX_IMPLEMENTATION](UI_UX_IMPLEMENTATION.md) | Prior implementation audit/evidence and screenshots | Authority links updated; evidence retained |
| [SIGN_LIBRARY_CONTENT](SIGN_LIBRARY_CONTENT.md) | Dated sign provenance, exclusions and coverage | Reviewed; retained unchanged, not recertified |
| [ROAD_RULES_CONTENT](ROAD_RULES_CONTENT.md) | Dated lesson sources/corrections and gaps | Reviewed; retained unchanged, not recertified |
| [CLAUDE](../CLAUDE.md) | Delegation to AGENTS | Reviewed; retained unchanged |

### Validation and actual evidence

- Final `node .expo/documentation-review/validate.cjs` passed across **22 documents, 372 relative links and 98 literal source-path references**, with three structurally checked Mermaid blocks, 16 unique ADR IDs and no missing-link/source-path, privacy-pattern or format issues. The helper uses the existing local Node runtime, lives under ignored `.expo/` and is not a new app dependency or tracked build artifact.
- Mermaid flowchart source was manually reviewed for declared nodes/edges, quoted future labels, delimiters and actual-versus-future separation. No Mermaid renderer/parser is installed; no rendering pass or package installation is claimed. Supplied manual extracts and the historical PRD were not reverified as current legal guidance.
- SHA-256 comparison confirms the legacy PRD matches the pre-rewrite original. Original Markdown hard breaks/formatting are preserved in that archive; authored current docs were checked for trailing whitespace and final newlines.
- The initial/follow-up `git -c core.safecrlf=false diff --check` passes are recorded; final review includes new Markdown text, scope, terminology, chronology, subject ownership and issue references against the owner's brief. Issues were not re-fetched and no remote status change is asserted.
- Hash comparison of **200 pre-existing changed/untracked implementation and icon-kit files** shows no changes during this task. Prior UI/UX edits remain intact. No progress/reset action or provisional question import was performed.
- Application tests/builds were **not rerun for documentation-only changes**. Existing 15 December implementation evidence remains: 108 tests / 12 suites, TypeScript, scoped lint and final local web export passed; full validation stopped at two existing generated-hook lint warnings. Native/signed-device and current online security/compatibility evidence remain open. Detailed dated outcomes are in [readiness](PRODUCTION_READINESS.md) and the preceding implementation entry below.

### Remaining decisions, blockers and next task

Open product decisions: final daily/XP/level economy and late-expiry/date qualification; eligibility/identity/award metadata for the ten future badge concepts; verified examination timing/section scoring, source rights and publication eligibility; practical class/configuration applicability, instructor workflow and report evidence; final native identity and complete accessibility/content coverage.

Technical/release blockers remain: ENG-001 compatibility, full-repository generated-hook lint warnings, ENG-002 EAS/intake exclusion gaps including untracked `data/Demo-Mock/`, M3 mode/set/version/migration design, unbalanced question coverage, content rights/review and signed-device/security gates. Nothing here closes M2/M3 or certifies production readiness.

**Git status at completion:** `v1/dev` / `2aa9f16`, with pre-existing UI/UX changes plus **14 updated Markdown documents and five new Markdown files** from this assignment (four subject references and the legacy archive). Nothing staged, committed or pushed. The prior icon kit, review screenshots and `data/Demo-Mock/` remain local; the provisional directory is untouched/unreviewed/unimported. Only an approved commit/push will make the new checkpoint available through GitHub.

**Recommended next task / approvals:** owner reviews the current implementation and documentation diff, especially the policy amendment and daily-expiry note. Obtain separate approval before a bounded commit/push. Then separately approve M2 compatibility/full-lint/intake-protection remediation; follow with M3 content/contract review before M4/M5 assessment implementation. No dependency installation, cloud build/upload, deployment, private-source publication or branch operation is authorised by this handover.

## Review continuation: 15 December 2026

Confirmed `v1/dev` at `2aa9f16` with the existing UI/UX working changes and owner-supplied inputs preserved. No Git mutation or dependency change occurred. Local-link review of the eight affected documentation files passed with no missing targets; `git -c core.safecrlf=false diff --check` passed. The prior long-running export/validation sessions were no longer available after interruption; their unobserved completion is not treated as a pass. Offline web export and final validation were restarted; final results follow. The 14 December results below remain dated historical evidence.

- `npm.cmd run validate` again passed sign verification and TypeScript, then exited 1 at the same two existing generated-hook lint warnings; its chained Jest step was skipped.
- After visual-review adjustments (48-pixel web pickers and the last onboarding brand label), `npm.cmd run test:coverage` passed **12 suites / 108 tests**. Current coverage: statements **90.79%**, branches **93.60%**, functions **87.36%**, lines **94.76%**; daily helper 100%. Thresholds remain unchanged.
- Final `npm.cmd run typecheck` and `npm.cmd exec --offline -- eslint app components store utils __tests__ jest.config.cjs --max-warnings=0` passed. No code changes followed those checks.
- The initial 15 December offline web export passed (1,917 modules / 1,035 assets). A later export after the two visual adjustments wrote `dist`, but PowerShell stderr redirection returned exit 1; a plain-output run with an explicit native exit code was used to resolve that ambiguity rather than calling the redirected run a pass.
- **Final web export passed, exit 0:** `$env:EXPO_OFFLINE='1'; npm.cmd run export:web`, followed by explicit `$LASTEXITCODE` reporting. Final bundle: 1,917 modules, 1,035 assets and 2.3 MB web entry. The export stayed local.
- An approved headless Edge launch outside the sandbox succeeded with an isolated review profile. Browser smoke checks exercised onboarding → Home → five-question daily setup → answer all five → submission → reload. The synthetic 40% result earned **30 practice + 25 daily = 55 XP**, one saved result and a one-day streak, retained on reload. Preview class switching left saved storage byte-for-byte unchanged; motorcycle omitted parking while light vehicles showed it. No personal learner records were used.
- Final browser checks confirmed Enter-key activation of Daily Quick Play, three 48-pixel web pickers, and page width matching viewport width at 320 and 390 pixels. Mobile Home/Practice/Driver Preview and desktop Profile screenshots are saved under [docs/review/ui-ux-2026-12-15](review/ui-ux-2026-12-15). Before-change screenshots were not available; these are after captures only. Physical Android/iOS, native font scaling and assistive-technology checks remain pending; native JS exports were not rerun for this assignment.

Final screenshots/export outcome and remaining device-only checks are described in [the implementation report](UI_UX_IMPLEMENTATION.md). The earlier sandbox browser failure below is superseded by this successful local review; no cloud build or upload was involved.

## Scoped UI/UX assignment: 14 December 2026

**Checkpoint:** `v1/dev`, HEAD/upstream `2aa9f16`; reviewed `main` baseline `54058fc`. Implementation is local and uncommitted. The owner explicitly authorised this bounded runtime/UI assignment. Earlier documentation-only and onboarding notes below are dated historical checkpoints, not the current scope boundary. Existing uncommitted onboarding edits/tests were preserved and extended.

**Implemented:** Learn / Practice / Home / Progress / Profile navigation, central returning-user Home dashboard, Learners and unavailable Drivers pathways, local Profile and badge states, temporary practice/controls class browsing, common signs/rules/controls foundation, Quick Play plus honest Coming soon mock entry, supplied PNG icon kit, reduced card shadows and presentation-only class-selected Driver Preview/sample report. Full details, audit findings, file inventory and open decisions are in [UI_UX_IMPLEMENTATION](UI_UX_IMPLEMENTATION.md).

**Daily policy:** At least five questions, every question answered and submission required. The daily entry configures five mixed questions. Any qualifying Quick Play set earns 25 extra daily XP once per local calendar day alongside normal 30/60 practice XP. Wrong answers can qualify as activity; short/partial/abandoned sets cannot. Rewards/history/active clearing update together. Duplicate/stale submissions and restored active IDs already present in history cannot reward again. Historical XP/streaks/badges/check-in dates remain intact. Storage version 1 and existing snapshots/identifiers remain unchanged; history is never replayed for rewards. See ADR-007.

**Validation on 14 December 2026:**

- Inspected installed Expo 58.0.26, Router 58.0.32, React 19.3.0 and RN 0.88.1; read matching SDK 58 reference and Router documentation before framework changes.
- `npm.cmd run validate`: sign verification passed (956 reviewed images / 963 source records), TypeScript passed, then lint exited 1 for two pre-existing warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs` (`crypto`, `serializedToolInput`). The chained command therefore skipped Jest. No gate/configuration was weakened.
- `npm.cmd run test:coverage`: passed, **12 suites / 108 tests**; coverage statements 91.66%, branches 91.08%, functions 84.40%, lines 95.09%; daily helper 100% in every metric. Includes actual hydration/legacy rewards, calendar transitions, insufficient/partial/abandoned activity, repeat/duplicate/restored submission, class browsing, Profile, tab order, Driver Preview isolation and badge states.
- `npm.cmd exec --offline -- eslint app components store utils __tests__ jest.config.cjs --max-warnings=0`: passed. This is a separate changed-source check; full-repository lint remains blocked as above.
- `git -c core.safecrlf=false diff --check`: passed at review. Final local export/visual outcomes are recorded below when available.
- Early development runs exposed a tab API type mismatch and test-mock/assertion issues; these were corrected. The final passing coverage result supersedes those earlier runs.
- A local headless Edge visual check was attempted with an isolated ignored browser profile. It could not provide a usable page: the browser reported repeated GPU-process failures and `GPU process isn't usable`, after initial DevTools connection failures. No before/after screenshot or browser interaction is claimed. The local review server was stopped; physical Android/iOS, font scaling, keyboard and screen-reader checks remain pending.

**Preserved / deferred:** Dependency manifests, lockfile, CI, ignore files, question bank, maintained signs and original sign artwork are unchanged. M2 / Issue #2 and M3 / Issue #3 remain deferred. No online dependency check/audit/Doctor, installation, cloud build/upload, deployment, branch operation, commit or push occurred. No signed-device, native screen-reader or physical-device layout readiness is claimed.

The owner-supplied untracked icon kit remains intact; runtime imports only its PNG registry. The unrelated untracked `data/Demo-Mock/` directory remains untouched, unreviewed and unimported. It is not protected by current intake exclusions; resolve protection with ENG-002 before future staging/upload. Never stage the entire working tree automatically.

**Review boundary / next task:** Stop for owner review before committing or pushing. Review the daily constants, two historical badge-art mappings and actual layout. Then separately approve M2 compatibility/intake-exclusion remediation; review practical-class procedures and M3 content/contracts before implementing real driver instruction or demo/mock assessments. Uncommitted work is not available to a collaborator reviewing GitHub.

## Implementation update: 14 December 2026

- Owner-approved direction implemented in the live workspace: improve the existing learner-first journey rather than introduce a separate replacement flow.
- [app/(onboarding)/index.tsx](<../app/(onboarding)/index.tsx>) now asks learners to choose Light Motor Vehicle / Code 2, Heavy Motor Vehicle / Code 3 or Motorcycle / Code 1 before completing setup.
- The learner route selection persists the existing `selectedVehicleType` preference and can still be changed in Study and Practice.
- The journey screen presents the learner licence FAQ as expandable, accessible answers and places the FAQ and suggested learning path before the final Continue action.
- The suggested path is explicitly recommended, not forced: Signs, Road Rules and Controls can be explored in any order and Practice remains available at any time.
- The FAQ's driver-supervision wording was aligned to the supplied learner FAQ without adding an unverified motorcycle exception.
- Focused onboarding validation: 11 tests passed. TypeScript passed. Full lint reached unrelated existing warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs` and exited with warning count 2; these warnings were not changed.
- Working implementation files:
  - [app/(onboarding)/index.tsx](<../app/(onboarding)/index.tsx>)
  - [__tests__/onboarding.test.tsx](../__tests__/onboarding.test.tsx)
- No dependency/configuration change, branch switch, commit, push or cloud/build operation was performed. The untracked `data/Demo-Mock/` directory remains untouched and unreviewed.

Updated: 13 December 2026, 11:05 SAST (UTC+02:00). Author: Codex, following the owner's approved shared-documentation milestone and multi-exam clarification.

## Historical checkpoint: 13 December 2026, before the M1 push

This section retains the earlier audit/alignment history. Its shared-documentation work was subsequently accepted and pushed as `2aa9f16`; it is not the current uncommitted task. Use the latest entry at the top for actual present Git state and approval boundaries.

- Active branch: `v1/dev`.
- Reviewed code baseline / HEAD: `54058fc6aa25d2c828a99d3c06c2544affc1e592` (merge of [PR #1](https://github.com/Illumyn-Logic/K53-RSA-App/pull/1)).
- Starting HEAD: `f90e605fbad43299a3b578aecabe403493928d57`.
- At the 13 December inspection, `origin/main` was `54058fc` and `origin/v1/dev` was `f90e605`; local `v1/dev` then held the unpushed alignment. Later M1 shared context was pushed at `2aa9f16`.
- At that pre-commit inspection, eight tracked Markdown files and six new context documents were local pending review. Those M1 documents are now in `2aa9f16`; today's separate UI/UX and governance edits remain local.
- The owner approved audit findings, documentation-only Milestone 1, and fetch/fast-forward if clean and non-divergent. No commit, push, dependency/configuration changes or exam implementation is authorised.

## Work completed

Fetched `origin`, checked the clean working tree and ancestry, and fast-forwarded `v1/dev` to `origin/main`. The two commits have identical file trees; the alignment introduced no runtime changes.

Prepared the shared context, implemented-architecture map, roadmap/remediation proposal, accepted decisions, current/proposed assessment contract and this handover. Corrected the agent SDK instruction to SDK 58. Reconciled current user journeys and dated readiness/security statements, marked historical PRD assumptions and added a sign-coverage gap register while retaining source/editorial records.

Follow-up owner clarification: support multiple mock tests/exam sets through the shared engine, possibly two initially, with no fixed one- or two-set limit. Recorded this in agent guidance, decisions, architecture and assessment/roadmap context. Inspected the subsequently supplied `hmv-test-01.json` read-only outside the repository; only this first provisional set is available. No second set was assumed or created, and no question/media content was copied or imported.

This records the documentation preparation before M1 was committed/pushed as `2aa9f16`. That M1 work left runtime, dependencies, content, assets and build/ignore/CI configuration unchanged. Later UI/UX work is a separate local implementation described above.

## Files created or updated

Created:

- `docs/PROJECT_CONTEXT.md`
- `docs/ARCHITECTURE.md`
- `docs/ROADMAP.md`
- `docs/HANDOVER.md`
- `docs/DECISIONS.md`
- `docs/EXAM_ENGINE.md`

Updated:

- `AGENTS.md`
- `README.md`
- `docs/IMPLEMENTATION_PLAN.md`
- `docs/USER_JOURNEY_AND_APP_FLOW.md`
- `docs/prd.md`
- `docs/PRODUCTION_READINESS.md`
- `docs/DEPENDENCY_SECURITY.md`
- `docs/SIGN_LIBRARY_CONTENT.md`

`CLAUDE.md` continues to delegate to AGENTS. No original source archive or question/illustration record was changed.

## Decisions recorded

The owner accepted the existing offline Expo/React Native architecture; reuse of Zustand/persistence/components; one assessment engine with mode policies and multiple independent mock tests/exam sets; backward-compatible attempts/results; demo isolation from XP/mastery/examination history; distinguishable mock statistics; preserved unfinished practice; explicit review/publication metadata for new questions; the maintained sign catalogue; and no external backend at this stage. Two initial sets are possible, with room for more. [DECISIONS](DECISIONS.md) records rationale and unresolved implementation choices.

## Validation and evidence

### Documentation milestone

- `git fetch origin`: passed under the owner's explicit approval.
- Clean-tree/branch/ancestry guards and `git merge --ff-only origin/main`: passed; no merge commit created.
- `git diff --quiet f90e605 HEAD`: exit 0; code trees identical across alignment.
- Versioned SDK 56/58 references and EAS ignore documentation read; SDK 58 is now the implementation reference.
- `git -c core.safecrlf=false diff --check`: passed for tracked documentation changes. Read-only PowerShell checks of the six new files passed for trailing whitespace and final newlines.
- Read-only PowerShell checks: all 14 changed/new documents inspected; 133 relative link targets resolved with zero broken links; tracked/untracked changes restricted to the approved Markdown files. Privacy-pattern inspection found no private Drive links, user-profile paths, credential/token patterns or private-key headers in this document set.
- Cross-document review distinguishes installed versions from recorded CI expectations, historical test dates from current evidence, accepted direction from implementation approval, and reported package contents from locally available inputs. The PRD is retained as historical planning; original provenance records are unchanged.
- `git diff --exit-code HEAD` restricted to application, data/assets, tests, dependencies and build/upload configuration: passed; those files are unchanged. Source inventory was re-read: 92 questions (87/3/2), 84 illustrated questions and 956 published signs.
- Application tests/builds are not rerun solely for documentation edits. No dependencies installed; no online Expo/registry shell checks, cloud builds/uploads or GitHub writes performed. The owner-approved Git fetch is recorded above.
- Follow-up read-only `ConvertFrom-Json` inspection of the supplied external JSON: 68 unique IDs (4 demo, 64 mock); mock category counts 28/28/8; all suggested answer IDs resolve to options; all 68 records require review (56 inferred/unverified, 12 needing verification). There are 39 unique examination image references and 34 distinct candidate image paths across 28 questions; direct JSON-relative checks found none of the 39 examination images. This is structural inspection, not answer/image/rights approval.

### Earlier audit evidence, retained with its date

On 13 December, `npm.cmd run validate` passed on `f90e605`: 956 sign assets verified; TypeScript and zero-warning lint passed; 92 tests across 11 suites passed; 94.05% line coverage for the store and selected core utilities. The aligned code tree is identical. This is the preceding audit result, not a newly executed documentation-milestone test run.

Remote main [CI run](https://github.com/Illumyn-Logic/K53-RSA-App/actions/runs/49081521283) passed validation but failed Expo compatibility, skipping Doctor, audit and exports. The failure remains open; see ENG-001. Export/browser checks remain the 29 November snapshot; online Doctor/security findings remain the 19 November snapshot in [readiness](PRODUCTION_READINESS.md) and [security](DEPENDENCY_SECURITY.md).

## Outstanding issues and unverified inputs

- ENG-001: seven recorded Expo dependency compatibility expectations; no dependencies changed.
- ENG-002: local SNA JSON lacks an EAS exclusion; provisional exam-package intake/build-upload protections need verification before any upload.
- Published bank remains 87 signs, 3 rules and 2 controls, shared across vehicle routes; substantial category/content expansion is required.
- The first supplied HMV JSON is structurally inspected outside the repository. The ZIP/media/integration notes and any second mock set remain awaited. Answers, image mappings, rights and publication eligibility remain unverified. No source content imported.
- Examination timing, allocation and pass thresholds are provisional; rights, answer verification and instructor review remain gates.
- Generic exam media, multi-mode storage/migration, section scoring and separate mock statistics are not implemented; architecture choices remain open.
- Current-sign completeness/amendments, signed-device checks, final app identity/signing, publisher/store/privacy details and dependency maintenance remain release blockers.

## Recommended next milestone and approvals

The historical recommendation was owner review before the M1 commit/push; M1 is now shared at `2aa9f16`. A separate review/approval is still required before committing or pushing the later local UI/UX/governance work. No future commit SHA is assumed.

Propose **M2: engineering stabilisation** as specified in [ROADMAP](ROADMAP.md): protect local/private source inputs, recheck and align supported dependencies, preserve all validation gates, inspect the upload archive locally, and record actual outcomes. M2 implementation and any required installations/network shell commands need approval. Cloud builds, publication and examination-feature work remain separate decisions.
