# Project context

Reviewed: 13 December 2026. Code baseline: `54058fc6aa25d2c828a99d3c06c2544affc1e592` on `v1/dev`, aligned with `origin/main` by an owner-approved fast-forward. Use [HANDOVER](HANDOVER.md) for the latest working state and approval boundary.

## Purpose and collaboration

K53 RSA App / K53-101 is an existing South African learner-driver preparation application maintained in Illumyn-Logic/K53-RSA-App. The objective is comprehensive preparation across learner licence Codes 1, 2 and 3, with study, practice, review and eventually distinct demonstration and mock examination experiences.

The project owner sets priorities and approvals. ChatGPT supports planning, research and review; Codex inspects and changes the actual workspace. GitHub and maintained repository documents carry shared context. Uncommitted or unpushed work and separate chat histories are not automatically visible to the other collaborator.

The repository is public at this checkpoint. This document is a sanitised development reference, not a copy of private conversations or source-package links.

## Verified implementation

| Area | Current behavior |
| --- | --- |
| Runtime | Expo 58.0.26; React Native 0.88.1; React 19.3.0; Expo Router 58.0.32; TypeScript |
| State and storage | Zustand 5.0.14; AsyncStorage on native, localStorage on web; storage version 1 |
| Platforms | Android, iOS and web; native content bundled offline; web cold starts need hosted assets |
| Entry | Explicit hydration, three introduction screens, journey selection and saved completion; returning users open Home |
| Study | Light vehicles first; saved heavy/motorcycle alternatives; signs, rules and controls in order; recommendations from actual practice |
| Practice | Category or mixed selection, configurable counts, immediate explanations, locked answers, fixed 30-minute deadlines and saved attempts |
| Results | Percentage score, answer/illustration snapshots, topic review, elapsed time and latest 100 results |
| Progress | Local XP, check-ins, streaks, badges, module completion and confirmed reset preserving setup/preferences |
| Services | No implemented account, cloud sync, payment, map, location, advertising or analytics service |

The 80% target is a practice learning goal. Vehicle preference labels the attempt; the question pool is shared across vehicle routes. Internal `code8`/`code10` identifiers are retained for compatibility and are not learner licence code definitions.

See [architecture](ARCHITECTURE.md) for source paths, [current journeys](USER_JOURNEY_AND_APP_FLOW.md) for navigation and [readiness](PRODUCTION_READINESS.md) for verification and release requirements.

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

The JSON references 39 examination illustrations and 34 candidate sign image paths across 28 questions; those references do not establish that the image files or matches are valid. No examination illustration was found at its JSON-relative location during inspection. The recovered ZIP, media and integration documents remain awaited for review. The JSON has not been copied into the repository or imported; answer accuracy, rights and official examination settings remain unverified. [EXAM_ENGINE](EXAM_ENGINE.md) records the observed schema and remaining intake gate.

## Accepted direction and implementation boundaries

The owner accepted preservation of the existing architecture and offline-first design; one shared assessment engine supporting multiple mock tests/exam sets; backward compatibility; isolated demo rewards/history; distinguishable mock statistics; preservation of unfinished practice; explicit review/publication metadata for new questions; the existing sign catalogue; and no backend at this stage. Two initial mock sets are possible, with room for more; only the first provisional JSON has been supplied. These are product directions recorded in [DECISIONS](DECISIONS.md), not completed features.

The currently approved implementation is **Milestone 1: shared documentation and context alignment**. Its branch alignment is complete; the documentation awaits owner review before any commit or push. Dependency, runtime and build configuration changes are outside this milestone.

## Current issues and release blockers

- **ENG-001:** remote CI passes application validation, then fails Expo compatibility checks. Later Doctor, audit and export steps are skipped.
- **ENG-002:** `.gitignore` excludes the local SNA JSON but `.easignore` does not. Future local provisional examination inputs also need explicit upload protection before intake/builds.
- Demo and mock modes, mode-aware persistence/scoring and generic examination illustrations are not implemented.
- Current regulatory coverage, instructor review and artwork/question reuse permissions need verification. The historical sign chart does not prove exhaustive current coverage.
- Application identity/signing, signed-device testing, store assets/privacy and support ownership remain release gates.

The remediation proposal, task status and dependencies live in [ROADMAP](ROADMAP.md). There is no approval to change dependencies, deploy, build in the cloud, publish examination content, commit or push as part of this documentation milestone.

## Documentation map

- [AGENTS](../AGENTS.md): concise instructions and approval rules.
- [HANDOVER](HANDOVER.md): latest checkpoint, work and validation.
- [ARCHITECTURE](ARCHITECTURE.md): implemented technical structure.
- [DECISIONS](DECISIONS.md): accepted directions and open implementation choices.
- [ROADMAP](ROADMAP.md): task status and Milestone 2 proposal.
- [EXAM_ENGINE](EXAM_ENGINE.md): current practice engine and proposed mode contracts.
- [Historical PRD](prd.md): earlier ideas retained with superseded assumptions identified.

Consult the [SDK 58 reference](https://docs.expo.dev/versions/v58.0.0/) for framework work. Recheck installed versions and current authoritative transport requirements before implementing or publishing related changes.
