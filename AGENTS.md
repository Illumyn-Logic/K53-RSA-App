# K53 RSA App: agent instructions

## Start each significant session

1. Read [project context](docs/PROJECT_CONTEXT.md), [roadmap](docs/ROADMAP.md) and the latest [handover](docs/HANDOVER.md).
2. Inspect the active branch, working tree and relevant source files. Compare them with the recorded checkpoint; current code and Git state establish what is implemented.
3. Confirm the owner's approved task. Distinguish implemented behavior, accepted product direction, proposed implementation and unverified content.
4. Preserve existing work. Coordinate edits through repository documentation and GitHub; separate ChatGPT and Codex conversations do not synchronise automatically.

## Framework and architecture

- Extend this Expo / React Native / TypeScript application; reuse Expo Router, Zustand, persistence utilities, assessment components and the existing design system.
- The installed baseline is **Expo SDK 58** (`expo ~58.0.26`), React Native 0.88.1 and React 19.3.0. Before framework-specific code changes, read the matching versioned documentation at https://docs.expo.dev/versions/v58.0.0/ and inspect `package.json` and installed versions. Recheck this instruction after an approved SDK change.
- The earlier SDK 56 reference is historical. Dependency compatibility currently needs the separate Milestone 2 review; do not install or upgrade packages merely to change documentation.
- Remain offline-first. No external API or backend is approved at this stage. New dependencies and services require a demonstrated need and owner approval.
- Use one reusable assessment engine for future demo, practice and mock modes, supporting multiple independently identified mock tests/exam sets. The initial catalogue may contain two sets; one or two is not a fixed limit. These are accepted directions, not implemented functionality; see [exam engine](docs/EXAM_ENGINE.md).

## Product and design

- K53 RSA supports road knowledge, learner preparation and continuous driver learning. Learners is the current education pathway; Drivers is an isolated preview and future practical-learning area, not completed driver training.
- Follow the common recommended foundation: **Road Signs, Signals & Markings → Rules of the Road → Vehicle Controls** for every vehicle objective. Do not lock topics or vehicle classes. This supersedes the earlier light-vehicle-first learning policy; preserve the existing light-vehicle storage fallback and saved preferences.
- A primary motorcycle/light/heavy objective personalises learning without restricting exploration. Retain temporary cross-class browsing where implemented; do not assume every heavy learner is pursuing Code 10. See [learning framework](docs/LEARNING_FRAMEWORK.md).
- Keep the five-tab Home-centred layout and professional adult-learning presentation. Use the existing tokens, supplied static icon assets and utility icon library; functional emojis and arcade imagery do not belong in assessment UI. [Design system](docs/DESIGN_SYSTEM.md) owns visual rules.
- Quick Play is the existing practice engine; topic practice is a configuration within it. Test / Mock Examination stays Coming soon until the approved shared-engine work is implemented. [Gamification](docs/GAMIFICATION.md) owns actual reward rules: daily rewards require qualifying submitted activity, never an app-open or standalone tap. Preserve historical awards; current defaults are configurable, not a final economy.
- Keep the practical [Driver Preview](docs/DRIVER_MODULES.md) distinct from examination demonstration. It must not write assessment outcomes, completion, XP or badges.

## Branch and approval rules

- Develop on `v1/dev`; `main` is the reviewed integration baseline.
- Obtain owner approval before switching or creating branches, fetching/aligning branches, merging, rebasing, resetting, stashing, deleting work, committing or pushing. Act within any explicit approval already supplied for the current task.
- Never discard unrelated changes or force-push without explicit authorisation. Stop and report when an approved fast-forward cannot be performed safely.
- Complete reviewable changes and report validation before requesting commit/push approval. M1 shared context is already recorded at `2aa9f16`; the current UI/UX and documentation assignments do not authorise another commit or push. M2 / Issue #2 and M3 / Issue #3 remain separate work.

## Content and saved-data integrity

- Preserve stable question IDs, saved attempts, result snapshots, storage migrations and learner preferences while following the common learning foundation. Existing `code8`/`code10` storage IDs must not be silently renamed or confused with learner licence Codes 2/3.
- Keep `data/roadSigns.json` as the maintained application sign catalogue, with `data/signReview.json` and the generated asset map. Preserve original `data/101` metadata/artwork and its review flags; do not import a competing catalogue.
- Preserve recorded sign exclusions and legacy signal-question behavior unless authoritative evidence supports an approved change.
- New question content requires explicit publication eligibility, answer-review and provenance metadata. Provisional answers, inferred categories and candidate sign matches must not silently enter the published bank.
- Confirm reuse permission before committing or distributing third-party questions or images. Verify legal and examination requirements against current authoritative South African sources; the 80% practice target is not an official exam pass rule.
- Demo attempts must not affect XP, mastery or examination history. Mock statistics must remain distinguishable from practice. Entering either mode must preserve unfinished practice. Implementation details require architecture review.

## Validation, privacy and handover

- Preserve the validation gates in `package.json` and `.github/workflows/ci.yml`. Run checks appropriate to the change; record exact commands, actual results, skipped checks and dates. Documentation-only changes need scope, link, consistency and whitespace review rather than repeated application builds.
- Obtain approval before dependency installation, network-dependent shell commands or paid services. Read-only connected-source inspection may be used for the approved task.
- Do not claim a check passed unless it did. JavaScript exports do not establish signed-build or device readiness.
- The repository is public at the current checkpoint. Keep shared context suitable for public visibility: no credentials, signing secrets, private learner data, confidential transcripts, private resource links or uncleared third-party examination material.
- Preserve `.gitignore` and `.easignore` protections. Their known exclusion mismatch is tracked as ENG-002; no cloud upload is authorised by this milestone.
- Update affected documentation and `docs/HANDOVER.md` after significant work with the branch/baseline, changes, decisions, validation, open issues, approval boundaries and recommended next task. Only committed and pushed work is available to the collaborator reviewing GitHub.

## Documentation ownership and entry points

- Read the [current PRD](docs/prd.md), [context](docs/PROJECT_CONTEXT.md), [architecture](docs/ARCHITECTURE.md) and [journeys](docs/USER_JOURNEY_AND_APP_FLOW.md) for requirements versus actual code. Label implemented/tested, validation-pending, accepted, proposed, future, deferred, blocked and superseded material explicitly. Keep dates, baseline and related references current.
- Use one authority per subject: [design](docs/DESIGN_SYSTEM.md), [learning](docs/LEARNING_FRAMEWORK.md), [assessments](docs/EXAM_ENGINE.md), [rewards](docs/GAMIFICATION.md), [driver modules](docs/DRIVER_MODULES.md). Summarise and link elsewhere rather than duplicating specifications.
- Record changes in [decisions](docs/DECISIONS.md), status in [roadmap](docs/ROADMAP.md), sequence in [implementation plan](docs/IMPLEMENTATION_PLAN.md) and latest evidence in [handover](docs/HANDOVER.md). Retain superseded decisions and historical planning as clearly non-normative records.
- Consult [sign provenance](docs/SIGN_LIBRARY_CONTENT.md), [rules provenance](docs/ROAD_RULES_CONTENT.md), [dependency security](docs/DEPENDENCY_SECURITY.md) and [release readiness](docs/PRODUCTION_READINESS.md). Authored learning modules are application content, not disposable dependency modules.
- Google Drive holds canonical private research/source packages and working review records; GitHub holds engineering code, approved bundled assets, technical documentation, decisions, tests, issues and history. Do not create competing technical specifications or publish private Drive links. Separate conversations do not synchronise automatically.
