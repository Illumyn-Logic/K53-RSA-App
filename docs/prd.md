# K53 RSA: product requirements

Latest requirement/implementation update: **17 December 2026**, ADR-021. Exams have no progression locks or rewards; code selection is explicit. Only the supplied HMV Test 1 is enabled in development, with all review flags preserved. Planned papers are not fabricated content.

**Purpose:** the single current product requirements document. **Reviewed:** 16 December 2026. **Baseline:** `v1/dev` HEAD `8980ac8` plus pending refinements; earlier UI/UX work is committed and PR #4 merged. **Status:** accepted direction with implementation status identified per requirement; development examination contracts are implemented under ADR-021; learner publication remains gated. Related: [context](PROJECT_CONTEXT.md), [decisions](DECISIONS.md), [roadmap](ROADMAP.md).

## Revision history and authority

| Revision | Meaning |
| --- | --- |
| 29 July planning, annotated 13 December | Preserved byte-for-byte in [historical PRD](prd.legacy-2026-07-29.md); non-normative |
| 14–15 December UI/UX assignment | Implementation and test evidence in [UI/UX report](UI_UX_IMPLEMENTATION.md) |
| 15 December governance alignment | This file becomes the sole current PRD; common-foundation-first supersedes the old vehicle-first product policy |
| 16 December refinement and owner clarification | Full-set points and completion-based guided progression, compact badge presentation, content matrix and M3 architecture proposal; manual resource workflow retained |
| 17 December examination demo | ADR-021: explicit target code, shared practice/demo/mock runner, additive v2 saves and separate provisional HMV Test 1; review before deployment |

Code and Git state establish what exists; owner-approved requirements establish intended direction. Accepted direction is not proof of implementation, authoritative transport rules or release readiness. Status terms are defined in [project context](PROJECT_CONTEXT.md#documentation-governance).

## Product objectives, audience and needs

K53 RSA is a South African road education and driver development platform. It should support prospective learners, learner licence holders, practical-test candidates, licensed and professional drivers, knowledge refreshers and people exploring additional vehicle classes.

Users need a clear starting point, accessible explanations and illustrations, reliable saved work, useful revision, honest activity feedback and a distinction between educational practice and actual examination/training outcomes.

**Learners** covers theoretical road knowledge, learner preparation and educational assessment. **Drivers** is the future practical/continuous-learning pathway; only an illustrative preview exists today. Comprehensive professional-driver training is future functionality, not a current coverage claim.

## Functional requirements

| ID | Requirement | Working implementation / status |
| --- | --- | --- |
| FR-01 | Explain purpose on first launch; preserve setup and return to Home | Implemented/tested: introduction, vehicle preference, FAQ, final completion and hydration |
| FR-02 | Home dashboard with daily activity, continuation, pathways, XP and recent results | Implemented/tested; Learners opens Learn, Drivers unavailable with a separate preview |
| FR-03 | Learn / Practice / Home / Progress / Profile, Home central | Implemented/tested; `study` route retained |
| FR-04 | Common signs/signals/markings → rules → controls foundation, no compulsory locking | Implemented/tested; use [learning framework](LEARNING_FRAMEWORK.md) |
| FR-05 | Primary vehicle personalises learning without restricting exploration | Implemented partly: preferences, vehicle notes, controls and motorcycle access; category-specific exam suggestions await M3 |
| FR-06 | Search/filter/read signs and rules with accurate links and illustrations | Implemented/tested; existing catalogue/lessons retained, completeness and review gates remain |
| FR-07 | Vehicle-specific controls and modules | Class browsing and existing motorcycle modules implemented; light/heavy controls remain two shared introductory notes |
| FR-08 | Curated continuous-learning levels for learners and drivers; topic practice open from Learn | Implemented locally: five fixed foundation levels; Home/daily leads to the curated path, no custom or random daily Quick Play levels |
| FR-09 | Save/resume, preserve historical timing and review mistakes | Implemented locally: new guided attempts untimed; legacy/free deadlines retained; 100-result history plus guided first/latest/best and correction records |
| FR-10 | Activity-based daily bonus, preserve historical awards | Implemented locally: five questions accumulated from first-time full guided completions; +25 XP once/day, no replay/free-practice credit |
| FR-11 | Test — Mock Examination entry and multiple independent sets | Implemented locally: mandatory target-code prompt, independent saves/history, editable/deferred answers and sections; HMV Test 1 development preview only, other papers source-pending |
| FR-12 | Optional demonstration before each paper, with no reward/mastery/history pollution | Implemented locally: paper preparation, four untimed source questions for HMV Test 1, validated return/start handoff, volatile result and zero rewards/history impact; preserves unfinished practice and saved mock deadlines |
| FR-13 | Progress, local preferences, achievements, resources, privacy and confirmed reset | Implemented/tested; future badge artwork must not imply awards |
| FR-14 | Professional icons, accessible mobile/web layouts and safe areas | Implemented, unit/browser evidence available; physical-device and assistive-technology validation pending |
| FR-15 | Drivers starts with class selection and relevant modules/reporting | Preview implemented/tested with local-only state; real instruction, assessment and reports future |
| FR-16 | Expand reviewed content across vehicle classes and continuous learning | Accepted direction, M6; current shared 87:3:2 bank is incomplete |
| FR-17 | Purpose-led continuous learning, replay and corrections | Implemented locally: versioned foundation snapshots, full-submission advancement, first-completion 5+5 XP, personal best/stars and original mistakes. Broader stages and reviewed insights await content |

## Navigation and learning

The actual route map and first-time/returning flows live in [user journeys](USER_JOURNEY_AND_APP_FLOW.md); do not invent new route names for future features here. All vehicle objectives begin with the same recommended foundation. The existing light-vehicle fallback remains a saved-data compatibility detail and is not a prerequisite or learning-access policy.

Learner licence categories and driving licence codes must be distinguished; `code8`/`code10`/`code1` remain stable stored identifiers. Heavy-vehicle personalisation must not assume one eventual driving licence code. Prefer temporary browsing without changing the primary objective.

## Assessments, daily activity and educational engagement

Quick Play reuses the current practice runner with immediate feedback/locked answers. It serves learners and existing drivers; Learn retains its recommended open curriculum while Quick Play may mix areas. New guided attempts are untimed; historical timed saves and free topic practice keep their deadlines. No new lives, payment retries, XP losses or 80% advancement gate exists.

[GAMIFICATION](GAMIFICATION.md) owns first-completion 5+5 XP, best/stars, zero-reward replay and first-completion-only daily accumulation. Full submission advances regardless of score; partial submissions remain reviewable without completion credit. Historical awards and snapshots are preserved. [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md) owns the fixed coverage matrix, content gaps and empty reviewed-insight framework. Advanced stages cannot be claimed from the 87:3:2 bank.

[EXAM_ENGINE](EXAM_ENGINE.md) owns the separate demo/mock assignment. ADR-021 implements the development Test 1 runner and separate demonstration after owner clarification; review is required before deployment. Actual modes must preserve unfinished Quick Play and use distinct reward/history policies. Scores, stars, XP and badge artwork are educational, not official examination results or competence certification.

## Drivers and continuous learning

The current preview is a presentation demonstration, separate from examination demonstration. Its class selection and illustrative reports write no rewards or real progress. [DRIVER_MODULES](DRIVER_MODULES.md) owns the future catalogue, class applicability, proposed module/report structure and review gates. Reviewed practical instruction, actual observations and instructor evidence are required before genuine outcomes can be recorded.

## Non-functional and quality requirements

- **Offline-first:** native learning assets and saved practice work locally. Web cold starts need reachable hosted assets until an approved offline web strategy exists.
- **Data integrity:** retain stable IDs, answers, result snapshots, preferences, original deadlines, migrations and legacy signal rendering. New modes require an explicit compatible migration design.
- **Accessibility:** meaningful labels/roles/states, scalable readable text, accessible touch targets, safe areas, keyboard operation and narrow-screen wrapping. Device and assistive-technology evidence must supplement source/browser checks.
- **Design:** minimal, professional adult-learning UI using existing tokens and icon assets; avoid arcade imagery and functional emojis. [DESIGN_SYSTEM](DESIGN_SYSTEM.md) is authoritative.
- **Content:** preserve raw provenance/review flags; distinguish editorial integration from regulatory, instructor and rights approval. New questions require explicit publication eligibility before production selection.
- **Privacy:** device-local learning data; no new backend, authentication, cloud account, analytics or payment service is approved. Public documentation must exclude private links, learner data and secrets.
- **Maintainability:** extend Expo/Router/Zustand and existing components; preserve validation gates and require approval for new dependencies/services. Keep documentation ownership and implementation statuses explicit.

## Acceptance and evidence

The scoped UI/UX assignment is accepted for owner review when the five-tab Home-led flow, unrestricted learning, saved preference/attempt compatibility, Quick Play configuration, daily eligibility and duplicate protection, preview isolation, truthful badge states and bundled icons work without provisional content publication.

Historical evidence on 15 December: **108 tests / 12 suites**, TypeScript, changed-source lint and local web export passed; browser checks and after screenshots are linked in [UI/UX report](UI_UX_IMPLEMENTATION.md). The 16 December refinement reruns applicable application checks; actual results are in HANDOVER. Full validation still encounters the two existing generated-hook lint warnings; physical-device readiness remains pending. [PRODUCTION_READINESS](PRODUCTION_READINESS.md) owns release gates and dated evidence.

Future demo/mock acceptance includes mode isolation, preserved unfinished practice, independent set/version identity, reviewed timing/section scoring, editable mock answers, deferred feedback and no ineligible question selection. These are implemented locally with regression evidence in HANDOVER; real content verification and device/release acceptance remain open.

## Out of scope and unresolved approvals

The subsequent owner replies authorize development demo/mock implementation (ADR-021) and review before deployment. M2 dependency/build repairs, real practical instruction, further source distribution, production learning publication, backend/accounts/cloud sync, new dependencies, EAS uploads, deployment, commits and pushes remain outside approval. The additive storage-v2 implementation preserves existing practice.

Remaining decisions: reward defaults/economy, future achievement eligibility, final exam configurations/rights/publication evidence, reviewed practical class applicability, signed native identity/accessibility and eventual content/versioning contracts. [ROADMAP](ROADMAP.md) controls implementation sequencing and approvals.
