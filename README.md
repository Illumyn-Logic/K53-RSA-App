# K53 RSA

South African road knowledge, learner preparation and continuous driver learning, built with Expo, React Native and TypeScript.

Reviewed **15 December 2026** against `v1/dev` HEAD `2aa9f16` plus the local UI/UX implementation. That implementation and these documentation changes are **uncommitted and awaiting owner review**. The reviewed `main` baseline is `54058fc`; M1 shared context is already recorded at `2aa9f16`.

## Pathways and current scope

- **Learners:** signs, signals and markings; rules of the road; introductory controls; configurable Quick Play; saved answers/results and revision.
- **Drivers:** full practical learning is Coming soon. A separate vehicle-selected Driver Preview demonstrates proposed module/report layouts without recording progress, rewards or assessment outcomes.
- **Continuous learning:** current material can support road-knowledge refreshers. Verified practical training, professional-driver content and additional vehicle-specific coverage are future expansion.

Learn ? Practice ? Home ? Progress ? Profile is the five-tab layout, with Home central. Learn retains the internal `study` route. The recommended foundation is **Road Signs, Signals & Markings ? Rules of the Road ? Vehicle Controls** for every vehicle objective; topics are not locked.

Vehicle personalisation is a preference, not an access restriction. Motorcycle, light and heavy content remain browsable. Legacy `code1`, `code8` and `code10` storage values are preserved; learner categories and driving licence codes are distinct. The retained light-vehicle default is a compatibility fallback, not a vehicle-exclusive learning policy.

## Implemented in the working tree

- Three-screen introduction, vehicle selection, expandable FAQ and final setup completion; returning users open Home.
- Searchable sign library: 956 illustrations, eight families, details and related learning links.
- Rules course: 18 lessons across six chapters, with scenarios and vehicle notes.
- Two shared introductory controls notes and seven motorcycle reading modules.
- Quick Play: mixed/category configuration, immediate explanations, locked answers, 30-minute saved deadlines, replacement confirmation and answer review.
- Daily Quick Play: a fully answered, submitted set of at least five questions can earn the configured daily bonus once per local day. Opening the app earns no reward. See [gamification](docs/GAMIFICATION.md).
- Local XP/streaks, progress and results; Profile preferences, earned/locked/future badge artwork, resources and privacy links.
- Static custom PNG icons; existing utility icons; isolated Drivers preview.

**Test ? Mock Examination is Coming soon.** It is not another name for immediate-feedback Quick Play. Examination demonstration and multiple independent mock sets require the reviewed shared-engine extension described in [EXAM_ENGINE](docs/EXAM_ENGINE.md).

The published bank remains **92 shared questions: 87 signs, 3 rules and 2 controls**, including 84 illustrated questions. This is incomplete exam coverage. The 80% target is a practice goal, not an official examination pass rule. Instructor/rights review and regulatory verification remain release gates.

## Architecture and offline behaviour

Expo **58.0.26**, React Native **0.88.1**, React **19.3.0**, Expo Router **58.0.32**, Zustand **5.0.14** and TypeScript form the installed baseline; see [package.json](package.json). Matching SDK documentation is required before framework changes.

Native learning content is bundled. Progress uses AsyncStorage on native and localStorage on web, with explicit hydration, serialized writes, snapshots and storage version 1. There is no backend, account, cloud sync, advertising or analytics integration. Web cold starts still require hosted assets; no service worker is implemented.

## Development

Use a Node version supported by [package.json](package.json), normally Node 24 LTS, and npm. Windows PowerShell can use `npm.cmd`.

```sh
npm ci --no-audit --no-fund
npm start
npm run web
npm run android
npm run ios
```

For agent sessions, dependency installation and network-dependent checks require applicable owner approval. Do not upgrade packages merely to align documentation. Current compatibility remediation is deferred under M2 / Issue #2.

```sh
npm run validate
npm run test:coverage
npm run typecheck
npm run lint
npm run export:web
npm run export:native
```

Latest **15 December** implementation evidence: 108 tests / 12 suites, TypeScript, changed-source lint and local web export passed. Full validation stops at two existing generated-hook lint warnings. Remote compatibility, Doctor/security reassessment and signed-device readiness remain open; use [readiness](docs/PRODUCTION_READINESS.md) for dated evidence, not a blanket production-ready claim. This documentation-only assignment does not rerun builds.

## Documentation and ownership

| Document | Authoritative purpose |
| --- | --- |
| [AGENTS](AGENTS.md) | Agent entry point, approvals and integrity |
| [Current PRD](docs/prd.md) | Product requirements and acceptance criteria |
| [Project context](docs/PROJECT_CONTEXT.md) | Shared implementation and product context |
| [Architecture](docs/ARCHITECTURE.md) | Actual routes, components, state and interfaces |
| [User journeys](docs/USER_JOURNEY_AND_APP_FLOW.md) | Actual flows and separately labelled future flows |
| [Design system](docs/DESIGN_SYSTEM.md) | Tokens, components, icons and accessibility |
| [Learning framework](docs/LEARNING_FRAMEWORK.md) | Educational organisation and content quality |
| [Assessment engine](docs/EXAM_ENGINE.md) | Quick Play and future demo/mock contracts |
| [Gamification](docs/GAMIFICATION.md) | Current reward rules and unresolved economy |
| [Driver modules](docs/DRIVER_MODULES.md) | Preview boundaries and future practical framework |
| [Decisions](docs/DECISIONS.md) | Stable decisions, amendments and rationale |
| [Roadmap](docs/ROADMAP.md) | Milestones, issues and approval status |
| [Implementation plan](docs/IMPLEMENTATION_PLAN.md) | Delivery sequence and file-level references |
| [Sign provenance](docs/SIGN_LIBRARY_CONTENT.md), [rules provenance](docs/ROAD_RULES_CONTENT.md) | Existing editorial/source evidence and gaps |
| [Security](docs/DEPENDENCY_SECURITY.md), [readiness](docs/PRODUCTION_READINESS.md) | Dated checks and release blockers |
| [UI/UX report](docs/UI_UX_IMPLEMENTATION.md) | Previous implementation audit and screenshots |
| [Handover](docs/HANDOVER.md) | Latest checkpoint, validation and next task |

GitHub is the engineering source of truth. The private Google Drive collection holds original research, source packages and content-review working material; private links do not belong in this public repository. The earlier PRD is retained as [historical planning](docs/prd.legacy-2026-07-29.md), not a second active specification. Authored motorcycle learning modules are app content, distinct from dependency modules.

M2 engineering stabilisation, M3 examination/content review, future practical instruction, content expansion and release remain separate work. Provisional inputs must not be staged or uploaded before rights/review and exclusion protection are resolved. No cloud build, deployment, commit or push is authorised by the current documentation task.

## Licence

See [LICENSE](LICENSE). Repository licensing does not establish reuse rights for independently sourced questions, manuals or artwork.
