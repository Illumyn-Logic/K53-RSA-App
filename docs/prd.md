# K53 RSA: product requirements

**Purpose:** the single current product requirements document. **Reviewed:** 15 December 2026. **Baseline:** `v1/dev` HEAD `2aa9f16` plus the local UI/UX implementation; not yet committed. **Status:** accepted direction with implementation status identified per requirement. Related: [context](PROJECT_CONTEXT.md), [decisions](DECISIONS.md), [roadmap](ROADMAP.md).

## Revision history and authority

| Revision | Meaning |
| --- | --- |
| 29 July planning, annotated 13 December | Preserved byte-for-byte in [historical PRD](prd.legacy-2026-07-29.md); non-normative |
| 14?15 December UI/UX assignment | Local implementation and test evidence in [UI/UX report](UI_UX_IMPLEMENTATION.md) |
| 15 December governance alignment | This file becomes the sole current PRD; common-foundation-first supersedes the old vehicle-first product policy |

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
| FR-04 | Common signs/signals/markings ? rules ? controls foundation, no compulsory locking | Implemented/tested; use [learning framework](LEARNING_FRAMEWORK.md) |
| FR-05 | Primary vehicle personalises learning without restricting exploration | Implemented partly: preferences, vehicle notes, controls and motorcycle access; category-specific exam suggestions await M3 |
| FR-06 | Search/filter/read signs and rules with accurate links and illustrations | Implemented/tested; existing catalogue/lessons retained, completeness and review gates remain |
| FR-07 | Vehicle-specific controls and modules | Class browsing and existing motorcycle modules implemented; light/heavy controls remain two shared introductory notes |
| FR-08 | Quick Play configurable by category/mixed pool, count and temporary vehicle | Implemented/tested through existing engine; category drills are configurations, finer topic filtering future |
| FR-09 | Save/resume, enforce original deadline, review results and mistakes | Implemented/tested; one active practice slot, latest 100 results |
| FR-10 | Activity-based daily bonus, no standalone tap reward, preserve history | Implemented/tested; five/all-answered/submitted and 25 XP are current configurable defaults, not a final reward economy |
| FR-11 | Test ? Mock Examination entry and multiple independent sets | Entry implemented as Coming soon; real selection/scoring/content contracts deferred under M3, implementation future M5 |
| FR-12 | Examination demonstration with no reward/mastery/history pollution | Accepted direction, future M4; preserve unfinished practice |
| FR-13 | Progress, local preferences, achievements, resources, privacy and confirmed reset | Implemented/tested; future badge artwork must not imply awards |
| FR-14 | Professional icons, accessible mobile/web layouts and safe areas | Implemented, unit/browser evidence available; physical-device and assistive-technology validation pending |
| FR-15 | Drivers starts with class selection and relevant modules/reporting | Preview implemented/tested with local-only state; real instruction, assessment and reports future |
| FR-16 | Expand reviewed content across vehicle classes and continuous learning | Accepted direction, M6; current shared 87:3:2 bank is incomplete |

## Navigation and learning

The actual route map and first-time/returning flows live in [user journeys](USER_JOURNEY_AND_APP_FLOW.md); do not invent new route names for future features here. All vehicle objectives begin with the same recommended foundation. The existing light-vehicle fallback remains a saved-data compatibility detail and is not a prerequisite or learning-access policy.

Learner licence categories and driving licence codes must be distinguished; `code8`/`code10`/`code1` remain stable stored identifiers. Heavy-vehicle personalisation must not assume one eventual driving licence code. Prefer temporary browsing without changing the primary objective.

## Assessments, daily activity and educational engagement

Quick Play reuses the current practice runner, immediate feedback, locked answers, snapshots and 30-minute deadline. Topic-based practice stays within Quick Play. Test / Mock Examination must stay honestly unavailable until reviewed independent sets and mode policies exist. The 80% practice goal must never be advertised as a universal official pass rule.

[EXAM_ENGINE](EXAM_ENGINE.md) owns mode/set/configuration/attempt contracts and future scoring. [GAMIFICATION](GAMIFICATION.md) owns exact current reward processing, expiry, restoration, once-per-local-day rules and proposed badge eligibility. Current daily defaults require every selected question answered, at least five questions and submission. Short/partial/abandoned attempts earn no daily bonus; existing normal practice-submission XP is retained. No progress reset or historical reward reinterpretation is allowed.

XP, reading completion, practice percentage and badge art are educational indicators, not proof of competence, certification or readiness. The full reward economy and the other ten badge concepts remain unresolved.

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

Observed evidence on 15 December: **108 tests / 12 suites**, TypeScript, changed-source lint and local web export passed; browser checks and after screenshots are linked in [UI/UX report](UI_UX_IMPLEMENTATION.md). Full validation still fails on two existing generated-hook lint warnings. This documentation assignment does not rerun application checks or mark physical-device readiness complete. [PRODUCTION_READINESS](PRODUCTION_READINESS.md) owns the full release checklist and dated evidence.

Future demo/mock acceptance includes mode isolation, preserved unfinished practice, independent set/version identity, reviewed timing/section scoring, editable mock answers, deferred feedback and no ineligible question selection. Those are unimplemented requirements under M3?M5.

## Out of scope and unresolved approvals

M2 / Issue #2 engineering repairs, M3 / Issue #3 assessment/content design, real practical instruction, source-package publication, backend/accounts/cloud sync, new dependencies, EAS uploads, deployment, commits and pushes are not authorised by this documentation task.

Remaining decisions: reward defaults/economy, future achievement eligibility, final exam configurations/rights/publication evidence, reviewed practical class applicability, signed native identity/accessibility and eventual content/versioning contracts. [ROADMAP](ROADMAP.md) controls implementation sequencing and approvals.
