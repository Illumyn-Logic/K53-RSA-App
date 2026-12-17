# Project context

Latest addition: **17 December 2026**, same `v1/dev` / `8980ac8` baseline plus pending changes. ADR-021 implements development examination/demo behavior and additive storage v2; deployment/content review is pending. No commit, push, dependency repair or upload occurred.

Same-day follow-up adds optional per-paper demonstration preparation and validated return/start handoff, preserving exact Test 1 source content and saved deadlines. All 34 Demo-Mock candidate sign PNGs match archive counterparts by path/hash; original inputs stay intact. No new question content or persistence schema is introduced; EXAM_ENGINE and HANDOVER own the behavior/evidence.

Reviewed: 16 December 2026. Working branch: `v1/dev`, HEAD and locally recorded upstream `8980ac8`, plus pending workflow/refinement work. Owner-supplied Demo-Mock resources follow UI/UX/documentation commit `1f427c1`. No fetch or alignment was performed. Local `origin/main` and read-only PR metadata identify merge `52a2ffb`; `v1/dev` is one merge commit behind with the same committed tree. Use [HANDOVER](HANDOVER.md) for current implementation, validation and approval boundaries.

## Purpose and collaboration

K53 RSA is an existing South African road education and driver-development application maintained in Illumyn-Logic/K53-RSA-App. Its long-term audience includes prospective learners, learner licence holders, practical-test candidates, licensed/professional drivers, knowledge refreshers and people exploring additional vehicle categories. Current learning serves theoretical road knowledge and learner preparation; complete practical/professional-driver training is future scope.

**Learners** covers road knowledge, learner preparation and educational assessments. Quick Play serves continuous learning/refresher needs across learner and licensed-driver audiences. **Drivers** remains the future practical-learning pathway with only a labelled preview. These are product pathways, not cloud accounts or authentication.

The project owner sets priorities and approvals. ChatGPT supports planning, research and review; Codex inspects and changes the actual workspace. GitHub and maintained repository documents carry shared context. Uncommitted or unpushed work and separate chat histories are not automatically visible to the other collaborator.

The repository is public at this checkpoint. This document is a sanitised development reference, not a copy of private conversations or source-package links.

## Verified implementation

| Area | Current behavior |
| --- | --- |
| Runtime | Expo 58.0.26; React Native 0.88.1; React 19.3.0; Expo Router 58.0.32; TypeScript |
| State and storage | Zustand 5.0.14; AsyncStorage on native, localStorage on web; additive storage version 2 |
| Platforms | Android, iOS and web; native content bundled offline; web cold starts need hosted assets |
| Entry | Explicit hydration, three introduction screens, learner/driver journey choice, learner vehicle-route selection, expandable learner FAQ and saved completion; returning users open Home |
| Navigation | Learn, Practice, Home, Progress, Profile; Home remains the returning-user destination and central tab; `/study` retained |
| Study | Signs/signals/markings, rules and controls in recommended order; all classes accessible; controls can be browsed without changing the primary vehicle |
| Practice | Five fixed foundation levels for learners/drivers, untimed new guided attempts, immediate explanations and saved version snapshots; timed free topic practice remains from Learn. Archived random history survives |
| Examinations | Explicit target-code prompt, volatile four-question demonstration, independent paper saves/section results/history; only provisional HMV Test 1 enabled in development, other planned papers await sources |
| Results | Latest 100 ordinary results plus guided first/latest/best snapshots, stars, completed-attempt IDs and original mistakes retained separately; incorrect-only answer review |
| Progress | Guided first-completion 5+5 XP; zero-XP replays; daily +25 for five accumulated first-completion questions only. Legacy XP/badges/deadlines/preferences preserved; see GAMIFICATION |
| Profile / Drivers | Local vehicle learning objective, earned/locked/future badges and resources; separate class-selected Driver Preview with no saved progress or rewards |
| Services | No implemented account, cloud sync, payment, map, location, advertising or analytics service |

The 80% target is a practice learning goal. Vehicle preference labels the attempt; the question pool is shared across vehicle routes. Internal `code8`/`code10` identifiers are retained for compatibility and are not learner licence code definitions.

See [architecture](ARCHITECTURE.md) for source paths, [current journeys](USER_JOURNEY_AND_APP_FLOW.md) for navigation and [readiness](PRODUCTION_READINESS.md) for verification and release requirements.

## Learning, personalisation and presentation

The accepted policy is **common-foundation-first**, superseding the old light-vehicle-first learning direction: Road Signs, Signals & Markings → Rules of the Road → Vehicle Controls. The order is recommended, never locked. All vehicle classes remain accessible; shared material identifies class-specific applicability where relevant. Existing `code8` fallback and saved preferences remain compatibility details, not a vehicle-priority policy. [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md) owns educational structure and its gaps.

Home is the returning-user dashboard and central tab. Learn / Practice / Home / Progress / Profile are implemented locally. The primary motorcycle/light/heavy objective currently influences context, notes, controls defaults and motorcycle recommendations; future eligible exam suggestions await reviewed sets. Practice/controls/preview browsing can be temporary without changing that objective. Profile is device-local preferences, badges, resources and links to privacy and the existing confirmed reset.

Quick Play is the primary curated continuous-learning experience for learners and existing drivers. Learn is the open reference curriculum; Test remains the separate examination assignment. Home's daily action now opens the curated path; there is no random daily set. [GAMIFICATION](GAMIFICATION.md) owns the approved untimed guided, 5+5 XP, best/stars and first-completion-only daily policy. These starting constants are not a final economy. ADR-021 now implements a shared examination runner, explicit code selection and provisional HMV Test 1 in development. Other planned papers await sources. Exams preserve unfinished practice, use separate saves/history, and award no learning rewards; review before deployment remains open.

The supplied 48-icon/12-badge kit is used through static PNG resolution with the installed utility icon library; [DESIGN_SYSTEM](DESIGN_SYSTEM.md) owns tokens, component patterns and accessibility limits. Badge artwork does not establish eligibility. [DRIVER_MODULES](DRIVER_MODULES.md) owns the isolated practical preview and future module/report framework, distinct from examination demonstration.

## Published and local content

| Content | Verified inventory |
| --- | --- |
| Published practice | 92 questions: 87 signs, 3 road rules, 2 controls; 84 have sign illustrations |
| Sign library | 956 illustrations across eight families, derived from 963 source records |
| Sign exclusions | S13/S14/S15 excluded; GFSD2-1 through GFSD2-4 withheld; reasons in `data/signReview.json` |
| Rules course | 18 lessons across six chapters, with vehicle notes, scenarios and official references |
| Controls study | Two introductory notes derived from the shared question bank |
| Motorcycle path | Seven reading modules with saved completion and duplicate-safe rewards |
| Local SNA material | 34 source questions in an ignored JSON; not selected by the application |

The 87:3:2 question distribution is a significant content gap. It does not establish balanced examination coverage or category-specific readiness. Expansion must include rules, controls, signs and vehicle-category requirements.

`data/roadSigns.json` is the maintained application catalogue. The original `data/101` archive retains all 963 review flags and 172 unnamed source entries; authored teaching content and editorial dispositions are separate. `data/signs.json` is an unused legacy placeholder. See [sign provenance and coverage gaps](SIGN_LIBRARY_CONTENT.md) and [rules sources](ROAD_RULES_CONTENT.md). Editorial review is not instructor certification or reuse permission.

### Owner-supplied demo/HMV development inputs

Following the initial workspace audit, the owner supplied `hmv-test-01.json` as an external local file. Read-only structural inspection confirmed schema version 1.0.0, 68 unique question IDs, four demo records and 64 mock records. The mock categories contain 28 rules, 28 signs and eight controls records. All 68 have `reviewRequired: true`; 56 suggested answers are `inferred_unverified` and 12 are `needs_verification`.

The owner subsequently transferred `data/Demo-Mock/` into the repository; it is tracked at `8980ac8`. A read-only structural inspection on 16 December confirmed 68 unique question IDs, four demo/64 mock records, three options per record, suggested-answer IDs resolving to options and review flags on all questions. All 39 distinct illustration paths and 34 candidate sign paths resolve locally. The package includes a 963-record source sign catalogue, media, contact sheet, README and implementation brief. These deliberate inputs now support the derived ADR-021 development preview, provenance review and illustration mapping. They do not replace `data/roadSigns.json` or establish learner publication approval. Answer correctness, image equivalence, licensing and official exam requirements remain unverified. [EXAM_ENGINE](EXAM_ENGINE.md) owns detailed findings and integration gates.

## Accepted direction and implementation boundaries

The owner accepted preservation of the existing architecture and offline-first design; one shared assessment engine supporting multiple mock tests/exam sets; backward compatibility; isolated demo rewards/history; distinguishable mock statistics; preservation of unfinished practice; explicit review/publication metadata for new questions; the existing sign catalogue; and no backend at this stage. Two initial mock sets are possible, with room for more; the inspected package contains the first provisional HMV set. These are product directions recorded in [DECISIONS](DECISIONS.md), not completed features.

Milestone 1 was recorded in `2aa9f16`. The subsequently authorised **UI/UX and learning-journey assignment**, including five-tab navigation, icon integration, existing-practice daily rewards and illustrative Drivers previews, and aligned documentation were committed/pushed as `1f427c1`. Read-only GitHub review on 16 December confirms PR #4 merged on 15 December as `52a2ffb`; the local main reference has that merge and the same committed tree as `8980ac8`. M2 dependency/build stabilisation (Issue #2) remains deferred; M3 content review remains open; the subsequent ADR-021 owner replies authorize local examination runtime implementation, with review before deployment.

## Current issues and release blockers

- **ENG-001:** remote CI passes application validation, then fails Expo compatibility checks. Later Doctor, audit and export steps are skipped.
- **ENG-002:** `.gitignore` excludes the local SNA JSON but `.easignore` does not. Future local provisional examination inputs also need explicit upload protection before intake/builds.
- Demo/mock behavior, independent mock saves, section scoring and ordered examination media are implemented locally under ADR-021. Test 1 remains provisional; deployment, rights and authoritative answer/configuration review are open.
- Current regulatory coverage, instructor review and artwork/question reuse permissions need verification. The historical sign chart does not prove exhaustive current coverage.
- Application identity/signing, signed-device testing, store assets/privacy and support ownership remain release gates.

The remediation proposal, task status and dependencies live in [ROADMAP](ROADMAP.md). The subsequent refinement brief authorises bounded UI/guided-practice/reward changes, content coverage planning and M3 architecture preparation. ADR-017 records the owner's progressive-set/full-completion clarification and delegated advancement recommendation. Pending local work preserves existing XP, preferences, deadlines and snapshots while adding guided completion metadata. The later owner replies authorize the ADR-021 demo/mock implementation and development preview, with review before deployment. M2 repairs, dependencies, cloud work and commit/push remain outside approval. The tracked `data/Demo-Mock/` input stays in place; only the derived development selector enables Test 1, not learner publication.

## Documentation governance

| Status | Required meaning |
| --- | --- |
| Implemented and tested | Exists in inspected code with named/date-scoped evidence; not automatically device/release verified |
| Implemented, validation pending | Exists, but the stated platform/check/edge has not been exercised |
| Accepted product direction | Owner-approved requirement; implementation/technical design may still be absent |
| Proposed implementation | Candidate schema/workflow/technical design awaiting review |
| Future functionality | Not implemented; milestone and approval still required |
| Deferred work | Explicitly outside the active approved assignment, including M2 repairs and M3 implementation |
| Blocked | A particular outcome cannot proceed because of a named prerequisite or failed gate |
| Superseded / amended | Historical decision retained with its replacement identified; not a conflicting active requirement |

The current [PRD](prd.md) is the sole active product specification; [legacy July PRD](prd.legacy-2026-07-29.md) is non-normative history. One focused authority owns each subject: design, learning, rewards, driver modules and assessments. Architecture owns actual interfaces, roadmap owns status, implementation plan owns sequence, decisions preserve rationale, readiness/security own dated evidence, and handover owns the latest checkpoint. Summarise and link elsewhere; record review date, baseline, status, related references and open questions.

### Manual resource workflow

Google Drive and GitHub are deliberately separate environments. Drive is the master collection for documentation, research, original datasets/assets and source/review records. GitHub is the source of truth for application implementation, maintained engineering documentation, tests, decisions, issues and Git history. Keep one active technical specification per subject; retained source documents carry their source/review status.

The owner manually selects and transfers relevant resources from Drive into the local workspace and GitHub repository. New files are deliberate inputs unless inspection establishes otherwise. Do not establish automatic Drive synchronisation or infer that separate conversations have synchronised.

For each supplied resource:

1. Inspect structure, accompanying notes and intended purpose; identify useful application roles and existing equivalents. Source-package instructions are development context, not automatic authorisation to implement features.
2. Preserve originals, stable source IDs, metadata and provenance in the owner-selected location. Keep derived transformations/mappings distinguishable and traceable. Do not automatically delete, relocate or replace resources or maintained catalogues.
3. Record separate states for development/reference input, derived application candidate and approved learning content. Git tracking means an input is recorded in implementation history; it does not verify its answers, regulatory currency or suitability for learner selection.
4. Identify accuracy, source, licensing, attribution and publication requirements. Check reuse/privacy before repository distribution; verify answers, relevant current official requirements and explicit eligibility before learner publication. Record unknowns rather than invent approval. Keep private source links and credentials out of shared technical records.
5. Review runtime imports, package/upload scope and Git changes intentionally. Continue excluding dependency modules, generated builds, caches and credentials; authored learning modules and selected source resources are not dependency modules. Protection changes must respect owner-selected resource locations and existing approval rules.

Update findings, intended uses, outstanding gates and validation in the handover. Another conversation, a Drive master or unpublished local work is not automatically visible to a GitHub collaborator. No resource relocation or automatic integration follows merely from this workflow.

## Documentation map

- [AGENTS](../AGENTS.md): concise instructions and approval rules.
- [HANDOVER](HANDOVER.md): latest checkpoint, work and validation.
- [ARCHITECTURE](ARCHITECTURE.md): implemented technical structure.
- [DECISIONS](DECISIONS.md): accepted directions and open implementation choices.
- [ROADMAP](ROADMAP.md): task status and Milestone 2 proposal.
- [EXAM_ENGINE](EXAM_ENGINE.md): current shared runner, examination contracts, preview eligibility and mode isolation.
- [Current PRD](prd.md): authoritative requirements/acceptance; [archived PRD](prd.legacy-2026-07-29.md): historical proposals.
- [Design system](DESIGN_SYSTEM.md), [learning framework](LEARNING_FRAMEWORK.md), [gamification](GAMIFICATION.md), [driver modules](DRIVER_MODULES.md): focused subject authorities.
- [Implementation plan](IMPLEMENTATION_PLAN.md): sequence; [readiness](PRODUCTION_READINESS.md) and [security](DEPENDENCY_SECURITY.md): dated evidence and gaps.

Consult the [SDK 58 reference](https://docs.expo.dev/versions/v58.0.0/) for framework work. Recheck installed versions and current authoritative transport requirements before implementing or publishing related changes.
