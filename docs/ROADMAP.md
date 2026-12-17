# Roadmap and current work

Latest status: **17 December 2026**, same `v1/dev` / `8980ac8` baseline plus pending changes. ADR-021 implements the shared examination/demo behavior locally. Only HMV Test 1 is available as a development preview; review before deployment remains required. Git writes, M2 repairs and release are not authorized.

Reviewed: 16 December 2026. Working HEAD and locally recorded upstream: `8980ac8` on `v1/dev`, including owner-transferred resources after UI/UX/documentation commit `1f427c1`, plus pending refinements. Local main/PR merge baseline: `52a2ffb`, one merge commit ahead with the same committed file tree. Read-only GitHub review refreshed PR/issue/CI status; no fetch or branch alignment occurred. This is the canonical milestone/task list; [IMPLEMENTATION_PLAN](IMPLEMENTATION_PLAN.md) owns sequence and [HANDOVER](HANDOVER.md) owns actual evidence and approval boundaries.

## Milestone status

| Milestone | Status | Scope / exit condition |
| --- | --- | --- |
| M0: application audit | Complete; accepted | Code/content/Git/documentation inspected; findings accepted |
| M1: shared context | Accepted and pushed, `2aa9f16` | Shared context and assessment roadmap established; this checkpoint is no longer uncommitted |
| Scoped UI/UX and learning journey | Committed/pushed as `1f427c1`; PR #4 merged as `52a2ffb` on 15 December, confirmed by read-only review; device review pending | Five tabs, dashboard/pathways, Profile, common foundation and unrestricted browsing, Quick Play / unavailable Test, daily activity, icons/badges and isolated Drivers preview; see [report](UI_UX_IMPLEMENTATION.md) |
| Documentation alignment/governance | Alignment committed in `1f427c1`; current approved clarification is documentation and structural review | Document owner-controlled manual resource transfers, preserve inputs/provenance and distinguish development inputs from published learning content; no automatic Drive sync or runtime/M2/M3 changes |
| Post-implementation refinement / assessment preparation | Continuous-learning refinement implemented locally; owner review pending | ADR-020: untimed new guided levels, first-completion 5+5 XP, best/stars/corrections, first-completion-only daily accumulation, snapshot compatibility and empty reviewed-insight framework. No new Quick Play question; later exam implementation recorded separately below |
| M2: engineering stabilisation | Deferred, Issue #2 | Repair ENG-001 and ENG-002 without bypassing validation gates |
| M3: examination architecture and content review | Issue #3 remains open; contracts implemented under ADR-021, real content/rights/configuration gates open | Synthetic multi-set isolation and additive v2 compatibility; answers, applicability, media and authoritative requirements still need review |
| M4: examination demonstration | Implemented locally; owner/device review pending | Optional per-paper preparation/demo and return/start handoff, four untimed questions, volatile results, no rewards/history pollution or paused saved deadlines; provisional heavy-source examples gated to development |
| M5: multiple mock examinations | Shared runtime implemented locally; real-paper publication gated | Explicit code prompt, independent set/version saves, deferred editable answers, section results, separate history; HMV Test 1 preview only, other planned six/code papers await sources; no fixed engine cap |
| M6: comprehensive content expansion | Future; verification/rights/instructor gates | Balanced signs/rules/controls, class-specific material and reviewed practical/refresher content |
| M7: production readiness and release | Future / blocked on release gates | Engineering/security/content evidence, signed-device/accessibility checks, identity/signing and publication approval |

## High-priority engineering issues

### ENG-001: remote Expo compatibility gate fails

**Status:** Open; M2 proposal. [Main CI run](https://github.com/Illumyn-Logic/K53-RSA-App/actions/runs/49081521283) on 13 December passed installation and `npm run validate`, then failed `npx expo install --check`. Doctor, dependency audit and web/native exports were skipped. The PR run showed the same stopping point.

Read-only review on 16 December confirms the same gate outcome at the current shared `8980ac8` checkpoint: [run 49504591710](https://github.com/Illumyn-Logic/K53-RSA-App/actions/runs/49504591710) passed installation/application validation, failed compatibility and skipped Doctor/audit/exports. The table below remains the **13 December** package-expectation snapshot; no current installation list is inferred from step metadata.

The following are **recorded CI expectations**, not an approved install list or a claim about future latest versions:

| Package | Installed baseline | Expected by the 13 December run |
| --- | --- | --- |
| expo | 58.0.26 | ~58.1.3 |
| expo-router | 58.0.32 | ~58.1.0 |
| expo-splash-screen | 58.0.14 | ~58.0.15 |
| expo-status-bar | 58.0.5 | ~58.0.6 |
| react-native | 0.88.1 | 0.88.2 |
| react-native-screens | 4.30.1 | ~4.31.0 |
| jest-expo | 58.0.15 | ~58.0.16 |

### ENG-002: EAS exclusion gap for local provisional content

**Status:** Open; M2 proposal. `.gitignore` protects `data/sna-practice.json`, but `.easignore` lacks that rule. Expo uses `.easignore` instead of repository `.gitignore` files when preparing uploads. This creates a potential cloud-upload exposure despite the file being ignored by Git; there is no runtime import of the local SNA JSON.

Other raw `docs/_`, `data/_`, manuals, source sign archives and local tooling are already excluded from EAS uploads. Keep those protections and signing/environment exclusions intact. The owner deliberately supplied and committed `data/Demo-Mock/` in `8980ac8`; preserve it in place. Its source/review notes, JSON and media have received structural inspection, with content/rights review still open; ADR-021 subsequently adds a derived development-only runtime adapter. Decide appropriate build-upload exclusions under M2 without treating selected repository inputs as accidental or automatically moving them. See the [manual resource workflow](PROJECT_CONTEXT.md#manual-resource-workflow). No cloud operation is authorised here.

## Proposed Milestone 2 remediation plan

**Targeted source-protection proposal from the refinement review:** add `data/Demo-Mock/` and `data/sna-practice.json` to `.easignore` before cloud packaging; preserve the owner-selected tracked package in place. Git ignore rules cannot hide already-tracked material. Public source notes contain a Drive resource URL and rights remain unverified; request owner distribution/privacy review without copying that URL or automatically modifying originals. No ignore file, repository visibility or history was changed. Full package findings are in EXAM_ENGINE.

Implementation requires separate owner approval. M1's documentation-only boundary is historical; M1 is now pushed. The current documentation alignment does not approve M2 execution. Existing full-repository lint also fails on two generated modernize-hook warnings; preserve the zero-warning gate and investigate under separately approved engineering scope. Local test/web-export success does not close compatibility or this lint failure.

1. Recheck branch/worktree, the latest CI evidence and matching SDK 58 documentation. Record the exact dependency/lockfile baseline. Obtain approval for network-dependent checks/installations as part of M2 scope.
2. Review source inputs and upload scope before any build/upload. Mirror the SNA exclusion into `.easignore`; preserve deliberately selected repository resources in their owner-chosen locations and identify build exclusions separately. The earlier proposed relocation into `data/_/` is superseded by the manual-resource clarification. Keep private-only inputs and credentials excluded; review privacy/reuse for further repository distribution. Verify archive files, media, integration notes and answer-review records against their intended scope without deleting or moving originals automatically.
3. Reproduce compatibility findings and propose the smallest supported SDK 58 alignment. Check React Native/Jest preset and other coupled native/peer dependencies as well as the seven reported packages. Update approved manifest ranges and the lockfile together. Do not use force fixes, broad overrides or unrelated upgrades to obtain a green gate.
4. Run a clean, locked installation, `npm run validate`, `npx expo install --check`, `npm run doctor`, `npm run audit:dependencies`, `npm run export:web` and `npm run export:native`. Preserve the high/critical audit threshold, coverage limits, Doctor check and existing CI steps. Record any online failure as unresolved instead of disabling its gate.
5. Inspect an upload archive **locally**, after the exclusions are corrected and with approved tooling. Confirm absence of provisional/private inputs and secrets, while retaining required authored content and bundled sign PNGs. Do not upload the archive or start a cloud build as part of that verification. Discard or keep only appropriately ignored inspection artifacts.
6. Review the bounded manifest/lockfile/ignore diff, native peer alignment and saved-practice regressions. Update dated security/readiness/handover evidence. Obtain separate approval before commit, push or remote CI execution through a push.

**Expected affected files:** `package.json`, `package-lock.json`, `.easignore`; `.gitignore` only if a new intake location needs protection; affected readiness/security/handover documentation. App functionality and exam features remain outside the proposed M2 repair. Workflow edits require an identified problem and review, not gate removal.

**Acceptance criteria:** supported compatibility check passes; current regressions (108 tests / 12 suites at 15 December) and coverage gates pass; full zero-warning lint passes; Doctor and high/critical audit pass with actual online results; web/Android/iOS JavaScript exports pass; local archive inspection excludes source material/secrets and includes app assets; no saved-data reset or publication-status change; remote pipeline is green after an approved push. These checks still do not replace signed-device validation.

## Content gaps and dependencies

**Local validation blocker, 16 December:** offline web export cannot read installed Expo CLI `node_modules/expo/node_modules/@expo/cli/build/src/start/server/metro/debugging/getDebuggerType.js`. Node reports `UNKNOWN` / errno -4094 and PowerShell reports a corrupted/unreadable file. Reproduced with broader file access; no package files were changed. This is local tooling evidence, not proof of an upstream framework bug. A separately approved locked dependency repair and export/browser recheck are needed; do not bypass the export gate or silently perform M2 upgrades.

| ID | Status / priority | Required outcome |
| --- | --- | --- |
| CONTENT-001 | Open / high | Expand the three road-rules questions to cover the 18 lessons with independently verified answers and sources |
| CONTENT-002 | Open / high | Expand two introductory controls questions/notes into reviewed controls learning and assessment |
| CONTENT-003 | Open / high | Verify and model eligibility for learner Codes 1/2/3; current bank is shared, not category-specific |
| CONTENT-004 | Open / high | Maintain a current-sign coverage/amendment register; see [sign coverage gaps](SIGN_LIBRARY_CONTENT.md) |
| CONTENT-005 | Owner-transferred package tracked; JSON/media paths structurally inspected 16 December; accuracy/rights review open | Preserve original package/provenance; review answers, visual mappings and reuse/publication evidence before further distribution or learner integration |
| CONTENT-006 | Open / high | Establish explicit review/publication eligibility for new questions without manufacturing approval for legacy content |

The local supplied package confirms 68 records (four demo, 64 HMV), 68 unique IDs, review flags on every question and all 39 illustration/34 candidate sign paths present. File presence does not establish content accuracy, image equivalence or rights. The recorded HMV timing, category allocation and thresholds are provisional; no official configuration is approved for implementation. Candidate sign links require visual verification against the maintained catalogue. Instructor review and artwork/question rights remain gates for all intended release content. This is the first inspected source set; the accepted engine direction supports further sets without a fixed limit.

## Examination deployment follow-up

ADR-021 implements the shared runtime, identities, independent saves, additive v2 compatibility and source-preview mapping. Next complete M2 tooling/build protection and source answer/category/class/configuration/media/rights/privacy review before deployment. Preserve old question IDs, legacy signal rendering and unfinished practice. Planned six/code entries are not evidence that further datasets are supplied.

The implemented demonstration and mock flows now need owner/signed-device review, verified content and publication evidence. Test 1 remains a development preview; no reliable official pass result is claimed. Required acceptance tests include isolation between two distinct set definitions, as listed in [EXAM_ENGINE](EXAM_ENGINE.md). No package import or exam-mode code is authorised by M1.

## Release and longer-term work

The release checklist remains in [PRODUCTION_READINESS](PRODUCTION_READINESS.md): current content approval/rights, signed devices, native identity/signing, publisher/store/privacy details, dependency maintenance and operational ownership. Do not duplicate that checklist here or equate JavaScript exports with a release-ready binary.

Broader topic mastery, incorrect-answer drills, category-specific readiness, controls illustrations and practical driving preparation remain proposals. The Driver Preview is a presentation-only demonstration, not practical training. Multiple examination sets are accepted direction; actual sets require content and implementation approval. Cloud synchronisation, APIs and backend services remain unapproved. ENG/CONTENT labels are local tracking IDs; the owner identifies the deferred engineering and assessment work as GitHub Issues #2 and #3 respectively.

## Continuous-learning next work: 16 December 2026

Review the five-level coverage/gap matrix in [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md). Author a small original mixed rules/controls batch, obtain source-currency, answer/explanation, vehicle applicability and reuse review, then append fixed levels. No permanent catalogue cap is intended. Daily eligibility is intentionally finite until new first-completable levels exist; replay credit was explicitly declined. Insight-only rewards, final economy and full insight publishing remain future decisions. M2 remains separate. The brief retains a separately authorised Test 1 assignment, now implemented locally under ADR-021; see EXAM_ENGINE for the development preview and review-before-deployment boundary. No commit/push or cloud action is authorised by this checkpoint.
