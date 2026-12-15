# Project context

Reviewed: 15 December 2026. Working branch: `v1/dev`, HEAD/upstream `2aa9f16` (accepted/pushed M1 shared context), with local UI/UX and documentation alignment awaiting owner review. `54058fc` remains the reviewed `main` baseline. Use [HANDOVER](HANDOVER.md) for actual evidence and approval boundaries.

## Purpose and collaboration

K53 RSA is an existing South African road education and driver-development application maintained in Illumyn-Logic/K53-RSA-App. Its long-term audience includes prospective learners, learner licence holders, practical-test candidates, licensed/professional drivers, knowledge refreshers and people exploring additional vehicle categories. Current learning serves theoretical road knowledge and learner preparation; complete practical/professional-driver training is future scope.

**Learners** covers road knowledge, learner preparation, educational assessments and future mock examinations. **Drivers** is the future practical/continuous-learning pathway; only a labelled presentation preview exists. These are product pathways, not cloud accounts or a new authentication model.

The project owner sets priorities and approvals. ChatGPT supports planning, research and review; Codex inspects and changes the actual workspace. GitHub and maintained repository documents carry shared context. Uncommitted or unpushed work and separate chat histories are not automatically visible to the other collaborator.

The repository is public at this checkpoint. This document is a sanitised development reference, not a copy of private conversations or source-package links.

## Verified implementation

| Area | Current behavior |
| --- | --- |
| Runtime | Expo 58.0.26; React Native 0.88.1; React 19.3.0; Expo Router 58.0.32; TypeScript |
| State and storage | Zustand 5.0.14; AsyncStorage on native, localStorage on web; storage version 1 |
| Platforms | Android, iOS and web; native content bundled offline; web cold starts need hosted assets |
| Entry | Explicit hydration, three introduction screens, learner/driver journey choice, learner vehicle-route selection, expandable learner FAQ and saved completion; returning users open Home |
| Navigation | Learn, Practice, Home, Progress, Profile; Home remains the returning-user destination and central tab; `/study` retained |
| Study | Signs/signals/markings, rules and controls in recommended order; all classes accessible; controls can be browsed without changing the primary vehicle |
| Practice | Quick Play: mixed/topic selection, configurable counts, immediate explanations, locked answers, 30-minute deadlines and saved attempts. Test / Mock Examination is Coming soon |
| Results | Percentage score, answer/illustration snapshots, topic review, elapsed time and latest 100 results |
| Progress | Practice XP plus a once-per-local-day bonus for fully answered, submitted sets of at least five questions; historical streaks/badges preserved; confirmed reset preserves setup/preferences |
| Profile / Drivers | Local vehicle learning objective, earned/locked/future badges and resources; separate class-selected Driver Preview with no saved progress or rewards |
| Services | No implemented account, cloud sync, payment, map, location, advertising or analytics service |

The 80% target is a practice learning goal. Vehicle preference labels the attempt; the question pool is shared across vehicle routes. Internal `code8`/`code10` identifiers are retained for compatibility and are not learner licence code definitions.

See [architecture](ARCHITECTURE.md) for source paths, [current journeys](USER_JOURNEY_AND_APP_FLOW.md) for navigation and [readiness](PRODUCTION_READINESS.md) for verification and release requirements.

## Learning, personalisation and presentation

The accepted policy is **common-foundation-first**, superseding the old light-vehicle-first learning direction: Road Signs, Signals & Markings → Rules of the Road → Vehicle Controls. The order is recommended, never locked. All vehicle classes remain accessible; shared material identifies class-specific applicability where relevant. Existing `code8` fallback and saved preferences remain compatibility details, not a vehicle-priority policy. [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md) owns educational structure and its gaps.

Home is the returning-user dashboard and central tab. Learn / Practice / Home / Progress / Profile are implemented locally. The primary motorcycle/light/heavy objective currently influences context, notes, controls defaults and motorcycle recommendations; future eligible exam suggestions await reviewed sets. Practice/controls/preview browsing can be temporary without changing that objective. Profile is device-local preferences, badges, resources and links to privacy and the existing confirmed reset.

Quick Play is the existing educational practice engine, including category/mixed configurations. Test — Mock Examination is an unavailable entry, not realistic exam simulation. Daily activity is already implemented locally, with five/all-answered/submitted and 25 XP as configurable starting defaults; exact expiry, reward and historical-state behaviour belongs in [GAMIFICATION](GAMIFICATION.md). The long-term reward economy is not finalised.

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

### Provisional demo/HMV inputs: JSON inspected, media awaited

Following the initial workspace audit, the owner supplied `hmv-test-01.json` as an external local file. Read-only structural inspection confirmed schema version 1.0.0, 68 unique question IDs, four demo records and 64 mock records. The mock categories contain 28 rules, 28 signs and eight controls records. All 68 have `reviewRequired: true`; 56 suggested answers are `inferred_unverified` and 12 are `needs_verification`.

The JSON references 39 examination illustrations and 34 candidate sign image paths across 28 questions; those references do not establish that the image files or matches are valid. No examination illustration was found at its JSON-relative location during the earlier inspection. The recovered ZIP, media and integration documents were awaited at that checkpoint. That audit did not copy or import the JSON. The newly present local `data/Demo-Mock/` directory has not been reviewed by this assignment; answer accuracy, rights and official examination settings remain unverified. [EXAM_ENGINE](EXAM_ENGINE.md) records the earlier observed schema and remaining intake gate.

## Accepted direction and implementation boundaries

The owner accepted preservation of the existing architecture and offline-first design; one shared assessment engine supporting multiple mock tests/exam sets; backward compatibility; isolated demo rewards/history; distinguishable mock statistics; preservation of unfinished practice; explicit review/publication metadata for new questions; the existing sign catalogue; and no backend at this stage. Two initial mock sets are possible, with room for more; only the first provisional JSON has been supplied. These are product directions recorded in [DECISIONS](DECISIONS.md), not completed features.

Milestone 1 was recorded in `2aa9f16`. The owner subsequently authorised a scoped **UI/UX and learning-journey assignment**, including five-tab navigation, icon integration, existing-practice daily rewards and illustrative Drivers previews. These changes are local pending owner review. M2 dependency/build stabilisation (Issue #2) and M3 full assessment/content work (Issue #3) remain deferred.

## Current issues and release blockers

- **ENG-001:** remote CI passes application validation, then fails Expo compatibility checks. Later Doctor, audit and export steps are skipped.
- **ENG-002:** `.gitignore` excludes the local SNA JSON but `.easignore` does not. Future local provisional examination inputs also need explicit upload protection before intake/builds.
- Demo and mock modes, mode-aware persistence/scoring and generic examination illustrations are not implemented.
- Current regulatory coverage, instructor review and artwork/question reuse permissions need verification. The historical sign chart does not prove exhaustive current coverage.
- Application identity/signing, signed-device testing, store assets/privacy and support ownership remain release gates.

The remediation proposal, task status and dependencies live in [ROADMAP](ROADMAP.md). This assignment does not authorise dependency changes, deployment, cloud builds, examination publication, commits or pushes. The untracked `data/Demo-Mock/` input remains untouched and unreviewed; earlier external-JSON observations above are historical, not a review of that directory. No provisional package is imported by the application.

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

Google Drive is the canonical private collection for original research, provisional datasets, product/review working records, illustration/icon masters and historical planning. GitHub is canonical for engineering source, approved bundled assets, technical specifications, tests, decisions, issues and Git history. Do not maintain competing technical specifications or publish private Drive links. Another conversation, a Drive record or unpublished local work is not automatically visible to a GitHub collaborator. Review and publication remain explicit gates.

## Documentation map

- [AGENTS](../AGENTS.md): concise instructions and approval rules.
- [HANDOVER](HANDOVER.md): latest checkpoint, work and validation.
- [ARCHITECTURE](ARCHITECTURE.md): implemented technical structure.
- [DECISIONS](DECISIONS.md): accepted directions and open implementation choices.
- [ROADMAP](ROADMAP.md): task status and Milestone 2 proposal.
- [EXAM_ENGINE](EXAM_ENGINE.md): current practice engine and proposed mode contracts.
- [Current PRD](prd.md): authoritative requirements/acceptance; [archived PRD](prd.legacy-2026-07-29.md): historical proposals.
- [Design system](DESIGN_SYSTEM.md), [learning framework](LEARNING_FRAMEWORK.md), [gamification](GAMIFICATION.md), [driver modules](DRIVER_MODULES.md): focused subject authorities.
- [Implementation plan](IMPLEMENTATION_PLAN.md): sequence; [readiness](PRODUCTION_READINESS.md) and [security](DEPENDENCY_SECURITY.md): dated evidence and gaps.

Consult the [SDK 58 reference](https://docs.expo.dev/versions/v58.0.0/) for framework work. Recheck installed versions and current authoritative transport requirements before implementing or publishing related changes.
