# K53 RSA

South African road knowledge, learner preparation and continuous driver learning, built with Expo, React Native and TypeScript.

Reviewed **16 December 2026** against `v1/dev` HEAD `8980ac8` plus pending refinements and workflow documentation. The earlier UI/UX work is committed in `1f427c1`; PR #4 merged as `52a2ffb`. The new guided-path/reward/UI refinements and assessment proposal remain **uncommitted and awaiting owner review**. See HANDOVER for actual checks and branch status.

## Pathways and current scope

- **Learners:** signs, signals and markings; rules of the road; introductory controls; guided Quick Play; saved answers/results and revision.
- **Drivers:** full practical learning is Coming soon. A separate vehicle-selected Driver Preview demonstrates proposed module/report layouts without recording progress, rewards or assessment outcomes.
- **Continuous learning:** Quick Play is the primary curated road-knowledge and refresher experience for learners and experienced drivers. Verified practical/professional training and broader class-specific coverage remain future work.

Learn / Practice / Home / Progress / Profile is the five-tab layout, with Home central. Learn retains the internal `study` route. The recommended foundation is **Road Signs, Signals & Markings → Rules of the Road → Vehicle Controls** for every vehicle objective; topics are not locked.

Vehicle personalisation is a preference, not an access restriction. Motorcycle, light and heavy content remain browsable. Legacy `code1`, `code8` and `code10` storage values are preserved; learner categories and driving licence codes are distinct. The retained light-vehicle default is a compatibility fallback, not a vehicle-exclusive learning policy.

## Implemented in the working tree

- Three-screen introduction, vehicle selection, expandable FAQ and final setup completion; returning users open Home.
- Searchable sign library: 956 illustrations, eight families, details and related learning links.
- Rules course: 18 lessons across six chapters, with scenarios and vehicle notes.
- Two shared introductory controls notes and seven motorcycle reading modules.
- Quick Play: five fixed foundation levels, objectives and introductory challenge labels; untimed new guided attempts, immediate feedback and saved level/version snapshots. Full submission advances regardless of score; personal best, stars and correction records support zero-XP replays. Existing timed attempts retain their deadlines.
- Daily Quick Play: five questions accumulated from first-time guided completions earn +25 XP once per local day. Replays and free topic practice do not count. Only five levels currently exist, so daily eligibility ends until reviewed levels are added. See [gamification](docs/GAMIFICATION.md).
- Guided first-completion XP is `5 × questions + 5 × correct answers`; replays/partial sets earn no level XP. Free topic practice from Learn retains its 30/60 completion policy. Existing XP/streaks/badges remain intact; stars, guided levels and the XP level have distinct meanings. Points have no defined redemption purpose.
- The current five guided levels are a starter, not a complete curriculum. Former random extended-review completions/results remain preserved for historical review but are not counted as current curated progression. More stages require reviewed content that meaningfully broadens rules and controls coverage.
- Local progress/results and Profile preferences; earned/available badge groups with upcoming artwork collapsed, resources and privacy links.
- Static custom PNG icons; existing utility icons; isolated Drivers preview.

**Test — Mock Examination** now prompts a target code and offers an untimed demonstration plus a development-only HMV Test 1 preview. Exams have editable answers, deferred review, saved deadlines and separate history, with no learning-level lock or rewards. Other planned Tests 1–6 per code await supplied sources. Every Test 1 answer/configuration remains provisional; review is required before deployment. See [EXAM_ENGINE](docs/EXAM_ENGINE.md).

The published bank remains **92 shared questions: 87 signs, 3 rules and 2 controls**, including 84 illustrated questions. This is incomplete exam coverage. The 80% target is a practice goal, not an official examination pass rule. Instructor/rights review and regulatory verification remain release gates.

## Architecture and offline behaviour

Expo **58.0.26**, React Native **0.88.1**, React **19.3.0**, Expo Router **58.0.32**, Zustand **5.0.14** and TypeScript form the installed baseline; see [package.json](package.json). Matching SDK documentation is required before framework changes.

Native learning content is bundled. Progress uses AsyncStorage on native and localStorage on web, with explicit hydration, serialized writes, snapshots and storage version 2 (additive practice compatibility and isolated examinations). There is no backend, account, cloud sync, advertising or analytics integration. Web cold starts still require hosted assets; no service worker is implemented.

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

The **previous 16 December checkpoint** passed 130 tests / 14 suites with 95.47% line coverage, TypeScript, scoped lint and local offline web export; that evidence predates the current curated-path refinement. Check [HANDOVER](docs/HANDOVER.md) for current examination/refinement checks and tooling blockers. Full repository lint previously stopped at two existing generated-hook warnings. Read-only CI review for the shared checkpoint showed application validation passed and Expo compatibility failed, with later checks skipped. Current Doctor/security reassessment and signed-device readiness remain open; use [readiness](docs/PRODUCTION_READINESS.md) for dated evidence and HANDOVER for validation limits.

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
| [Assessment engine](docs/EXAM_ENGINE.md) | Shared practice/demo/mock behavior, source review and deployment gates |
| [Gamification](docs/GAMIFICATION.md) | Current reward rules and unresolved economy |
| [Driver modules](docs/DRIVER_MODULES.md) | Preview boundaries and future practical framework |
| [Decisions](docs/DECISIONS.md) | Stable decisions, amendments and rationale |
| [Roadmap](docs/ROADMAP.md) | Milestones, issues and approval status |
| [Implementation plan](docs/IMPLEMENTATION_PLAN.md) | Delivery sequence and file-level references |
| [Sign provenance](docs/SIGN_LIBRARY_CONTENT.md), [rules provenance](docs/ROAD_RULES_CONTENT.md) | Existing editorial/source evidence and gaps |
| [Security](docs/DEPENDENCY_SECURITY.md), [readiness](docs/PRODUCTION_READINESS.md) | Dated checks and release blockers |
| [UI/UX report](docs/UI_UX_IMPLEMENTATION.md) | Previous implementation audit and screenshots |
| [Handover](docs/HANDOVER.md) | Latest checkpoint, validation and next task |

GitHub is the source of truth for application implementation and maintained engineering documentation. Google Drive is the master collection for documentation, research and original resources. The owner manually selects and transfers relevant resources into the workspace and repository; there is no automatic Drive synchronisation. Inspect deliberate owner-supplied inputs, preserve originals/provenance and record their intended use and review/licensing/publication requirements without automatically deleting or relocating them. Repository inputs and published learning content have separate review states; see the [manual resource workflow](docs/PROJECT_CONTEXT.md#manual-resource-workflow). Continue excluding dependency modules, generated builds, caches and credentials. Private source links do not belong in shared documents. The earlier PRD is retained as [historical planning](docs/prd.legacy-2026-07-29.md), not a second active specification. Authored motorcycle learning modules are app content, distinct from dependency modules.

M2 engineering stabilisation, M3 examination/content review, future practical instruction, content expansion and release remain separate work. Preserve selected development inputs in their owner-chosen location; check rights and privacy before repository distribution, and verify answers, eligibility and official requirements before app publication. Build-upload exclusions remain a separate review. No cloud build, deployment, commit or push is authorised by the current documentation task.

## Licence

See [LICENSE](LICENSE). Repository licensing does not establish reuse rights for independently sourced questions, manuals or artwork.
