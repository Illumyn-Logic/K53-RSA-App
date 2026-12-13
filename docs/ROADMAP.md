# Roadmap and current work

Updated: 13 December 2026. Baseline: `54058fc` on `v1/dev`. This is the canonical task list; [HANDOVER](HANDOVER.md) records the working checkpoint. Status labels distinguish implementation authorisation from accepted product direction.

## Milestone status

| Milestone | Status | Scope / exit condition |
| --- | --- | --- |
| Initial audit | Complete; findings accepted by owner | Existing code, content, Git state and documentation inspected; no feature implementation |
| M1: shared documentation and context alignment | Approved scope; documentation prepared for owner review | Safe fast-forward completed; current facts, accepted directions, issues and handover recorded; no commit/push approved |
| M2: engineering stabilisation | Proposed; implementation approval required | Repair ENG-001 and ENG-002 without bypassing validation gates |
| Content/package review and assessment design | JSON structurally inspected; media/rights review pending; implementation not approved | Review the complete provisional inputs, establish rights/eligibility and approve compatible multi-set contracts |
| Demonstration mode | Accepted direction; implementation not approved | Shared-engine integration with approved content and no effect on XP/mastery/examination history |
| Mock examination mode and multiple sets | Accepted direction; implementation not approved | Shared engine for multiple identified exam sets, possibly two initially; editable answers, deferred feedback, reviewed configuration and distinguishable statistics |
| Broader preparation and release | Proposed / gated | Verified category coverage, signed-device testing, publisher identity/privacy and content rights |

## High-priority engineering issues

### ENG-001: remote Expo compatibility gate fails

**Status:** Open; M2 proposal. [Main CI run](https://github.com/Illumyn-Logic/K53-RSA-App/actions/runs/49081521283) on 13 December passed installation and `npm run validate`, then failed `npx expo install --check`. Doctor, dependency audit and web/native exports were skipped. The PR run showed the same stopping point.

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

Other raw `docs/_`, `data/_`, manuals, source sign archives and local tooling are already excluded from EAS uploads. Keep those protections and signing/environment exclusions intact. The owner-supplied examination JSON was inspected outside the repository and remains there. Agree a protected intake location before copying it or extracting the remaining package.

## Proposed Milestone 2 remediation plan

Implementation requires owner approval; M1 changes documentation only.

1. Recheck branch/worktree, the latest CI evidence and matching SDK 58 documentation. Record the exact dependency/lockfile baseline. Obtain approval for network-dependent checks/installations as part of M2 scope.
2. Protect local source inputs before any build/upload. Mirror the SNA exclusion into `.easignore`; use the already Git/EAS-ignored `data/_/` hierarchy as the proposed provisional-package intake area, with no private links or source payload committed. If a different location is chosen, protect it in both ignore files before intake. Verify archive files, extracted media, integration notes and answer-review data are covered.
3. Reproduce compatibility findings and propose the smallest supported SDK 58 alignment. Check React Native/Jest preset and other coupled native/peer dependencies as well as the seven reported packages. Update approved manifest ranges and the lockfile together. Do not use force fixes, broad overrides or unrelated upgrades to obtain a green gate.
4. Run a clean, locked installation, `npm run validate`, `npx expo install --check`, `npm run doctor`, `npm run audit:dependencies`, `npm run export:web` and `npm run export:native`. Preserve the high/critical audit threshold, coverage limits, Doctor check and existing CI steps. Record any online failure as unresolved instead of disabling its gate.
5. Inspect an upload archive **locally**, after the exclusions are corrected and with approved tooling. Confirm absence of provisional/private inputs and secrets, while retaining required authored content and bundled sign PNGs. Do not upload the archive or start a cloud build as part of that verification. Discard or keep only appropriately ignored inspection artifacts.
6. Review the bounded manifest/lockfile/ignore diff, native peer alignment and saved-practice regressions. Update dated security/readiness/handover evidence. Obtain separate approval before commit, push or remote CI execution through a push.

**Expected affected files:** `package.json`, `package-lock.json`, `.easignore`; `.gitignore` only if a new intake location needs protection; affected readiness/security/handover documentation. App functionality and exam features remain outside the proposed M2 repair. Workflow edits require an identified problem and review, not gate removal.

**Acceptance criteria:** supported compatibility check passes; existing 92 tests and coverage gates pass; Doctor and high/critical audit pass with actual online results; web/Android/iOS JavaScript exports pass; local archive inspection excludes source material/secrets and includes app assets; no saved-data reset or publication-status change; remote pipeline is green after an approved push. These checks still do not replace signed-device validation.

## Content gaps and dependencies

| ID | Status / priority | Required outcome |
| --- | --- | --- |
| CONTENT-001 | Open / high | Expand the three road-rules questions to cover the 18 lessons with independently verified answers and sources |
| CONTENT-002 | Open / high | Expand two introductory controls questions/notes into reviewed controls learning and assessment |
| CONTENT-003 | Open / high | Verify and model eligibility for learner Codes 1/2/3; current bank is shared, not category-specific |
| CONTENT-004 | Open / high | Maintain a current-sign coverage/amendment register; see [sign coverage gaps](SIGN_LIBRARY_CONTENT.md) |
| CONTENT-005 | JSON structurally inspected; media/rights review awaited | Review the recovered ZIP/media/integration notes, suggested answers and mappings privately; obtain reuse/publication evidence before any public import |
| CONTENT-006 | Open / high | Establish explicit review/publication eligibility for new questions without manufacturing approval for legacy content |

The supplied JSON confirms 68 records (four demo, 64 HMV), 68 unique IDs and review flags on every question; the remaining package/media are not verified. The recorded HMV timing, category allocation and thresholds are provisional; no official configuration is approved for implementation. Candidate sign links require visual verification against the maintained catalogue. Instructor review and artwork/question rights remain gates for all intended release content. This is the first source set; a second may be supplied later, and the accepted engine direction supports further sets without a fixed limit.

## Later assessment milestones

Following M2 and complete source review, approve a small data-contract/migration milestone before learner-facing modes. Reuse current routes/components and the store; specify mode policies, a catalogue of independently identified/versioned exam sets, selection/resume behavior, compatible snapshots, deadlines, editorial eligibility and static image resolution. Preserve old question IDs, legacy signal rendering and unfinished practice. Possible initial delivery of two sets is not a catalogue size limit or evidence that a second dataset is already available.

Then implement an approved demonstration set with restart/exit guidance and no XP/mastery/examination-history changes. Follow with mock-set selection, navigation, deferred feedback, editable answers, answer-status review, persistent deadlines, duplicate-safe expiry/submission and separate statistics. Required acceptance tests include isolation between two distinct set definitions, as listed in [EXAM_ENGINE](EXAM_ENGINE.md). No package import or exam-mode code is authorised by M1.

## Release and longer-term work

The release checklist remains in [PRODUCTION_READINESS](PRODUCTION_READINESS.md): current content approval/rights, signed devices, native identity/signing, publisher/store/privacy details, dependency maintenance and operational ownership. Do not duplicate that checklist here or equate JavaScript exports with a release-ready binary.

Broader topic mastery, incorrect-answer drills, category-specific readiness, controls illustrations and practical driving preparation remain proposals. Multiple examination sets are accepted product direction; actual sets require content and implementation approval. Cloud synchronisation, APIs and backend services are not approved at this stage. No GitHub issue was open during the initial audit; these IDs are local tracking labels, not claims that issues have been created.
