# Development decisions

Reviewed: 15 December 2026 against `v1/dev` HEAD `2aa9f16` plus local UI/UX work. **Purpose:** stable product/architecture decision register, preserving original decisions and explicit amendments. **Status:** owner-approved directions are distinguished from implementation; no demo/mock completion is implied. [ROADMAP](ROADMAP.md) owns task status; focused documents own current detailed policies. New ADR-008 through ADR-016 record the comprehensive design/governance brief.

## ADR-001: extend the existing offline application

**Date:** 13 December 2026. **Implementation:** existing Expo/Router/Zustand architecture retained. **Related:** [ARCHITECTURE](ARCHITECTURE.md), [PRD](prd.md).

**Status:** Accepted product direction.

**Context:** Study, practice, local progress and asset provenance already work within Expo / React Native / TypeScript, Expo Router and Zustand.

**Decision:** Extend that architecture, remain offline-first and reuse existing components, store and persistence utilities. No external API/backend is approved at this stage.

**Alternatives:** A replacement scaffold, separate application or backend-led content migration.

**Rationale and consequences:** Preserve functioning code and local behavior, reduce migration scope and keep static learning usable offline. Any later infrastructure or new dependency needs a demonstrated requirement and owner approval.

## ADR-002: one assessment engine with explicit mode policies

**Date:** 13 December 2026. **Context:** the current runner implements educational practice only. **Implementation:** practice exists; demo/mock contracts and modes pending M3–M5. **Related:** [EXAM_ENGINE](EXAM_ENGINE.md), [ROADMAP](ROADMAP.md).

**Status:** Accepted product direction; implementation pending architecture review.

**Decision:** Develop demonstration, practice and mock modes through one reusable engine, with support for multiple independently identified mock tests/exam sets. The owner clarified that the initial catalogue may contain two sets and must be able to grow; there is no fixed one- or two-set limit. Preserve immediate feedback and locking in practice. Demonstration attempts must not affect XP, mastery or examination history. Mock statistics must remain distinguishable from practice statistics.

**Alternatives:** Three independent engines, or applying practice feedback/scoring indiscriminately to every attempt.

**Rationale and consequences:** Shared navigation, timing and persistence should support consistent behavior while mode policies control disclosure, editing, scoring and rewards. Multiple exam definitions can use the same engine; each requires stable identity, version, reviewed content and configuration. Attempts and results must retain the selected set/version so another set cannot change their meaning. The exact registry, selection UI and schema remain subject to architecture review. Current practice code contains assumptions that must be reviewed across UI, store and normalization; a UI flag alone is insufficient.

## ADR-003: preserve saved work and historical meaning

**Date:** 13 December 2026. **Context:** users already have saved attempts/results in version-1 storage. **Implementation:** current practice snapshots/restoration preserved; coexistence across future modes requires review. **Related:** [ARCHITECTURE](ARCHITECTURE.md), [EXAM_ENGINE](EXAM_ENGINE.md).

**Status:** Accepted product direction.

**Decision:** Preserve backward compatibility with existing attempts/results and preserve unfinished practice when entering demo or mock mode. Retain existing stable IDs, question/answer snapshots, legacy signal behavior and persisted vehicle identifiers.

**Alternatives:** Replacing the active slot on every mode change, clearing storage, or rescoring history against revised content.

**Rationale and consequences:** A learner's saved work must remain interpretable. Mode-specific active slots, migration shape, duration validation and history retention need a reviewed design. The existing storage version 1 and exact 30-minute validation cannot simply be reused for a differently configured examination.

## ADR-004: explicit review and publication eligibility for new questions

**Date:** 13 December 2026. **Context:** provisional inputs contain unverified answers/media. **Implementation:** no provisional publication; typed eligibility contract is unimplemented. **Related:** [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md), [EXAM_ENGINE](EXAM_ENGINE.md).

**Status:** Accepted product direction; data contract pending review.

**Decision:** New question content must carry explicit publication eligibility and review metadata, stable source identity and provenance. Provisional answers, inferred categories and candidate image/sign matches must remain excluded from production selection until approved. Reuse permissions must be established before third-party material is committed or distributed.

**Alternatives:** Automatically appending supplied JSON to the published bank, or treating structurally valid data as verified content.

**Rationale and consequences:** Extraction is distinct from answer verification, regulatory review and licensing. The reported demo/HMV package remains provisional. Existing published content must retain its actual review state; migration must not invent instructor certification or rights approval.

## ADR-005: maintain one application sign catalogue

**Date:** 13 December 2026. **Context:** original extraction and maintained learning catalogue serve different purposes. **Implementation:** existing catalogue/ledger/static assets retained. **Related:** [SIGN_LIBRARY_CONTENT](SIGN_LIBRARY_CONTENT.md), [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md).

**Status:** Accepted; current implementation already follows this structure.

**Decision:** Keep `data/roadSigns.json` as the maintained application catalogue, with `data/signReview.json`, generated asset resolution and original `data/101` provenance. Preserve recorded exclusions and original archive metadata/artwork.

**Alternatives:** Reimporting the original package as a second catalogue, guessed sign identities, or replacing verified artwork with approximations.

**Rationale and consequences:** Keep stable IDs and review history. New examination sign references must be checked against this catalogue; candidate related signs cannot substitute for a question's actual illustration. Current coverage gaps belong in [SIGN_LIBRARY_CONTENT](SIGN_LIBRARY_CONTENT.md).

## ADR-006: category coverage and truthful examination claims

**Date:** 13 December 2026; **amended:** 15 December 2026. **Context:** historical vehicle-first positioning and shared/incomplete exam coverage. **Implementation:** truthful practice labels retained; full category coverage incomplete. **Related:** ADR-008, [PRD](prd.md), [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md).

**Status:** Accepted release constraints; the light-vehicle-first learning-policy clause below is **superseded by ADR-008**.

**Original decision, retained as history:** Preserve the light-vehicle-first experience and expand preparation across learner Codes 1/2/3, signs, rules, controls and category-specific requirements. Keep the 80% practice target separate from official examination scoring.

**Current amendment:** recommend the same common foundation to every class without topic locks. Preserve existing vehicle defaults/preferences as compatibility details, not curriculum priority. Category coverage, verified official scoring and the distinction between learner categories/driving codes remain active constraints. ADR-008/009 give the rationale and consequences of the amendment.

**Alternatives:** Advertising the current shared bank as category-specific exam coverage, or applying provisional mock numbers as universal official requirements.

**Rationale and consequences:** The present 87:3:2 question distribution is materially unbalanced. Examination duration, section composition and thresholds require authoritative verification. An uncertain configuration needs an approved practice-simulation label. Stored driving-code-style identifiers are compatibility details, not a reason to rename learner licence codes.

## Open implementation choices

These are proposals/questions, not accepted technical designs:

- How active attempts coexist by mode while preserving unfinished practice and its deadline.
- The schema and migration version for dataset/configuration/illustration snapshots and mode-specific results.
- How separate mock statistics and retention interact with existing practice recommendations; whether any mock rewards are appropriate.
- The exact editorial states, required evidence and person responsible for publication approval.
- Verified examination configurations, multi-set identity/versioning and source-to-app mapping; the newly present local provisional intake remains unreviewed and its protection unresolved.

Milestone 1's documentation-only boundary is historical. The scoped UI/UX assignment below authorises the described runtime changes; M2/M3, dependencies, cloud operations, commits and pushes remain outside its approval.

## ADR-007: scoped navigation, activity rewards and previews

**Date:** 14 December 2026. **Context:** the owner authorised bounded changes before full exam implementation. **Implementation:** locally implemented/tested on 15 December, not committed. **Related:** [UI_UX_IMPLEMENTATION](UI_UX_IMPLEMENTATION.md), ADR-010 through ADR-015.

**Rationale:** reuse working routes/state and preserve historical data. **Alternatives:** a replacement application or premature real mock/practical modes. **Consequences:** five-tab and activity changes are local; deeper content/modes remain gated. The paragraphs below are a dated implementation snapshot; [GAMIFICATION](GAMIFICATION.md), [DESIGN_SYSTEM](DESIGN_SYSTEM.md) and [DRIVER_MODULES](DRIVER_MODULES.md) now own the current detailed rules, avoiding competing active specifications.

**Status:** Owner authorised; implemented locally on 14 December 2026, pending review.

**Decision:** Keep existing routes and engine. Display Learn, Practice, Home, Progress and Profile, with Home central. Home presents daily activity, continuation, Learners / unavailable Drivers pathways, shortcuts, XP/streak and recent activity. Profile's primary vehicle objective persists through existing identifiers; temporary practice/controls browsing does not overwrite it. The learning foundation remains signs/signals/markings, rules, controls, without locks.

**Daily policy:** `DAILY_MIN_ANSWERS = 5`, `DAILY_BONUS_XP = 25`. Every selected question must be answered and the set submitted. Wrong answers still count as activity. Any qualifying Quick Play set can earn the bonus; the daily entry defaults to five mixed questions. Submission atomically adds existing practice XP (30 or 60) and, at most once per local calendar day, the daily bonus and streak update. Abandonment, partial submission and shorter sets earn no daily bonus. Repeated submissions cannot replay rewards; additional completed sets retain normal practice XP. Existing historical XP, badge IDs and daily dates are retained, including a prior same-day check-in.

**Persistence:** No new persisted fields or schema migration are required; storage remains version 1. Eligibility is evaluated only during a new submission, never by scanning history at hydration. Valid old active attempts may qualify when completed and submitted under the new rule. Restored history is neither rescored nor rewarded. A clock date at/before the stored rewarded day cannot create another daily bonus.

**Presentation:** Owner-supplied static PNG icons replace functional emojis. Daily Practice artwork accompanies stored `Streak 3`; Consistent Learner accompanies `Road Legend`. These IDs and historical meanings remain visible. Other badge concepts remain explicitly future/unavailable, with no new award rules. Road Ready is not a competence claim. Drivers previews use local component state only, require class selection, show illustrative module/report placeholders and never create assessment records, XP or completion.

**Limits:** Test / Mock Examination remains Coming soon; the full demo/mock engine is M3. No provisional content publication, new backend, dependency or build configuration change is included.

## ADR-008: Common-foundation-first learning

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** The previous vehicle-first policy obscured the shared starting foundation.

**Decision:** Recommend signs/signals/markings, rules, then controls for every objective; keep topics open. Supersede ADR-006's priority clause, preserving defaults and saved choices.

**Rationale:** Visual recognition precedes behavioural rules and class-specific control context without excluding refreshers.

**Alternatives considered:** Retain light-vehicle-first curriculum; enforce completion locks.

**Consequences:** The default code8 fallback remains a compatibility detail. Source/class exceptions stay explicit.

**Implementation status:** Implemented in current learning order; product-policy amendment documented here.

**Related:** [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-009: Unrestricted cross-vehicle exploration

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** A primary objective was being confused with content access.

**Decision:** Use motorcycle/light/heavy preference for personalisation, not restrictions; allow temporary browsing and preserve stable IDs. Distinguish learner categories from driving codes.

**Rationale:** Users can explore another class without losing their primary objective or saved attempts.

**Alternatives considered:** Restrict content to the saved class; overwrite the preference for every browse.

**Consequences:** Current notes/defaults personalise partially; reviewed examination suggestions and deeper class-specific controls remain future.

**Implementation status:** Local preference/browsing behaviour implemented/tested; wider content/suggestions pending.

**Related:** [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-010: Learners and Drivers pathways

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** The product is broader than first-time learner preparation.

**Decision:** Learners serves theoretical knowledge and future assessment; Drivers serves future practical/continuous learning, currently an isolated preview.

**Rationale:** Licensed/professional-driver and refresher audiences fit the product vision without overstating today's scope.

**Alternatives considered:** Retain learner-only identity; advertise preview as complete training.

**Consequences:** Full practical content needs independent verification and instructor review; pathways do not introduce accounts.

**Implementation status:** Learners and disabled Drivers/preview entries implemented; full training future.

**Related:** [DRIVER_MODULES](DRIVER_MODULES.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-011: Home-centred five-tab navigation

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** Earlier navigation lacked a meaningful local Profile and duplicated dashboard actions.

**Decision:** Use Learn / Practice / Home / Progress / Profile, Home central and returning-user dashboard; retain study routes and local preferences.

**Rationale:** Clear navigation supports both pathways and saved continuation with compatible deep links.

**Alternatives considered:** Retain four tabs; move returning users away from Home; add cloud accounts.

**Consequences:** Profile manages local preferences/resources/badges; device/accessibility review still required.

**Implementation status:** Implemented and unit/browser-tested locally; uncommitted.

**Related:** [USER_JOURNEY_AND_APP_FLOW](USER_JOURNEY_AND_APP_FLOW.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-012: Quick Play and Test assessment hierarchy

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** Multiple competing drill labels risked confusing practice with examinations.

**Decision:** Keep Quick Play as the existing educational practice engine; topic drills are configurations. Test / Mock Examination is a future shared-engine mode with multiple independent sets.

**Rationale:** One engine and honest availability preserve educational feedback and prevent false official-exam claims.

**Alternatives considered:** Separate engines; expose topic drills as another top-level mode; relabel current feedback practice as mock.

**Consequences:** Demo/mock policies, configuration versions and separate statistics require M3 contracts before M4/M5 implementation.

**Implementation status:** Quick Play and Coming soon entry implemented; full modes unimplemented.

**Related:** [EXAM_ENGINE](EXAM_ENGINE.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-013: Activity-based daily check-in

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** Standalone tap rewards did not require learning activity.

**Decision:** Earn the daily bonus through qualifying completed/submitted Quick Play; current minimum/bonus are configurable starting defaults. Preserve historical XP/streaks/badges.

**Rationale:** Encourage participation without converting historical records or creating a second engine.

**Alternatives considered:** Keep tap-to-earn; grant rewards on app opening or partial/abandoned sets.

**Consequences:** Exact rules belong in GAMIFICATION. No schema change was needed; late-expiry and final economy decisions remain open.

**Implementation status:** Implemented/tested locally under prior UI/UX scope; this task documents, not changes, policy.

**Related:** [GAMIFICATION](GAMIFICATION.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-014: Custom icon and badge system

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** Functional emojis and asset availability could imply playful assessments or unearned awards.

**Decision:** Use supplied static PNG icons with current utility icons; preserve originals. Treat 12 badge concepts as artwork separate from eligibility.

**Rationale:** Consistent adult-learning presentation needs no new dependency or traffic-sign redraw.

**Alternatives considered:** Keep functional emojis; add an SVG dependency only for this kit; automatically award candidate badges.

**Consequences:** DESIGN_SYSTEM owns presentation; GAMIFICATION owns IDs/rules. Historical names remain meaningful; Road Ready is not certification.

**Implementation status:** PNG integration and two historical badge-art mappings implemented/tested; other awards unavailable/proposed.

**Related:** [DESIGN_SYSTEM](DESIGN_SYSTEM.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-015: Drivers demonstration boundary

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** A practical-pathway preview could be mistaken for real instruction or the examination demo.

**Decision:** Require local class choice, relevant illustrative modules and clearly labelled sample report; no actual results, progress, XP or badges.

**Rationale:** Explore the proposed experience while preserving saved practice and avoiding fabricated competence.

**Alternatives considered:** Enable full Drivers prematurely; apply every manoeuvre universally; record sample outcomes as real.

**Consequences:** Practical procedures/applicability/reports require evidence, rights and instructor review; examination demo remains separate.

**Implementation status:** Presentation-only preview and isolation implemented/tested; real module/report schemas future.

**Related:** [DRIVER_MODULES](DRIVER_MODULES.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-016: Google Drive and GitHub responsibilities

**Date:** 15 December 2026. **Status:** accepted owner direction; implementation status below.

**Context:** Private research, separate conversations and public engineering records can drift.

**Decision:** Drive is canonical private source/research/review/master-asset storage; GitHub is canonical engineering code, approved bundled assets, specifications, tests, decisions, issues and history. Keep one authority per technical subject.

**Rationale:** Explicit handover and public-safe engineering documents let collaborators share reliable context.

**Alternatives considered:** Duplicate active technical specifications across services; paste private links/transcripts into the public repo.

**Consequences:** No private Drive links or uncleared material in commits. Record dates/baselines/statuses, update handover and use relative links. M1 is pushed; later local work is not automatically shared.

**Implementation status:** Governance documented; no Drive/GitHub writes or new integration performed by this assignment.

**Related:** [PROJECT_CONTEXT](PROJECT_CONTEXT.md), [current PRD](prd.md), [roadmap](ROADMAP.md).
