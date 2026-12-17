# Development decisions

Reviewed: 16 December 2026 against `v1/dev` HEAD `8980ac8` plus pending refinements, ADR-016 clarification and ADR-017/018. Earlier decisions retain their dated evidence. **Purpose:** stable product/architecture decision register, preserving original decisions and explicit amendments. **Status:** owner-approved directions are distinguished from proposed examination architecture; no demo/mock completion is implied. [ROADMAP](ROADMAP.md) owns task status; focused documents own current detailed policies.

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

Current refinement note (16 December): ADR-017 now resolves full-set practice reward eligibility and guided progression; ADR-018 prepares a concrete M3 proposal. Earlier implementation snapshots below retain their dates. The local package is now structurally reviewed; visual/answer/rights and release review remain open.

These are proposals/questions, not accepted technical designs:

- How active attempts coexist by mode while preserving unfinished practice and its deadline.
- The schema and migration version for dataset/configuration/illustration snapshots and mode-specific results.
- How separate mock statistics and retention interact with existing practice recommendations; whether any mock rewards are appropriate.
- The exact editorial states, required evidence and person responsible for publication approval.
- Verified examination configurations, multi-set identity/versioning and source-to-app mapping; the local supplied package has structural review, while visual/answer/rights review and build-upload scope remain unresolved.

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

**Date:** 15 December 2026; clarified by the owner on 16 December 2026. **Status:** accepted owner direction, amended in place; implementation status below.

**Context:** Private research, separate conversations and public engineering records can drift.

**Decision:** Drive is the master collection for documentation, research and original resources; GitHub is the source of truth for application implementation and maintained engineering records. The owner manually selects and transfers resources into the workspace and repository. Inspect supplied datasets, assets and documents as deliberate development inputs; preserve originals/provenance and record application uses and verification/licensing/publication requirements. Distinguish reference inputs from published learning content. Do not automatically delete or relocate supplied resources or establish automatic Drive synchronisation. Keep one authority per technical subject.

**Rationale:** Explicit handover and public-safe engineering documents let collaborators share reliable context.

**Alternatives considered:** Duplicate active technical specifications across services; automatically synchronise Drive; classify new source inputs as accidental or automatically relocate them; paste private links/transcripts into the public repo.

**Consequences:** Source receipt, repository tracking, runtime integration and learner publication have distinct review states. Tracking does not establish answer or rights approval. Record dates/baselines/statuses and retain source flags; keep private links, credentials and material without reuse clearance out of new distributions. Continue excluding dependency modules, generated builds and caches. Resolve upload scope in place with the owner rather than prescribing a relocation. Unpublished local work is not automatically shared.

**Implementation status:** Manual workflow documented and the owner-transferred Demo-Mock package structurally inspected at `8980ac8`. No runtime integration or Drive synchronisation implemented; no source files moved/deleted. Earlier privacy, answer-review and content-release gates remain open.

**Related:** [PROJECT_CONTEXT](PROJECT_CONTEXT.md), [current PRD](prd.md), [roadmap](ROADMAP.md).

## ADR-017: Completion-based points and a guided Quick Play starter path

**Date:** 16 December 2026. **Status:** historical accepted direction, implemented locally; catalogue amended by ADR-019 and guided rewards/timing/daily policy superseded by ADR-020. This amended ordinary practice rewards in the dated ADR-007 snapshot; historical XP is retained.

**Context:** Empty/partial submissions could earn ordinary XP, while newcomers had no progressively sized path. The owner requested short introductory levels that grow with progress, points only on full-set completion and delegated the advancement recommendation.

**Decision:** Advance after a full submitted guided set; use score to guide revision rather than gate content or require 80% to unlock the next stage. The initial local implementation included 1–5-question foundation configurations and longer mixed reviews; ADR-019 supersedes that catalogue with a short curated path while preserving historical state. Centralise full-set eligibility and provisional 30/60 completion XP; incomplete/empty submissions save results with 0 XP. First guided completion earns completion XP once per stable level ID; replay can still satisfy independent daily rules. The daily minimum remains five and bonus 25; early guided levels earn completion XP without a daily bonus.

**Rationale:** Reward actual completion and reduce introductory workload without advertising activity/XP as knowledge mastery. Counts represent experience progression; reviewed content difficulty and balanced coverage need further work.

**Alternatives considered:** Require 80% to advance; derive guided progress from historical XP; award points for partial submissions; replace free practice; permanently fix a currency/economy now.

**Consequences:** Additive v1 completion IDs and optional attempt/result level metadata require backward-compatible normalization. Existing XP/badges/results are never recomputed. Home's XP level and the guided level index are distinct. Retain current 30-minute and late-finalization semantics; the brief's formal expiry policy still needs explicit review. No point-redemption purpose or permanent new achievement thresholds are approved.

**Implementation:** Existing runner/store/persistence reused; no mock/demo mode or provisional question import. Exact policy in [GAMIFICATION](GAMIFICATION.md), educational sequence in [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md), actual state changes in [ARCHITECTURE](ARCHITECTURE.md).

## ADR-019: Curated Quick Play foundation and legacy progression

**Date:** 16 December 2026. **Status:** catalogue/history decision remains accepted and implemented locally; timer/reward/performance/daily deferrals below are superseded by ADR-020. This originally amended ADR-017's catalogue; dated validation is retained in HANDOVER.

**Context:** The supplied Quick Play proposal asks for purposeful, fixed-question levels, a learning-stage presentation and a continuous path rather than progression driven only by larger question counts. The current published bank contains 92 questions, including only three road-rules and two controls questions; its six longer guided sets were random mixed samples and could not evidence curated progression or calibrated difficulty.

**Decision:** Make a five-level fixed-question foundation the primary Practice-tab experience. Each level exposes stable identity/version, objective, knowledge areas, challenge intent, applicability and prerequisites; repeated items are labelled as reinforcement. Do not call question count a difficulty measure. Keep the existing daily five-question mixed route and short topic practice from Learn, but remove the generic category/count/temporary-class form from the primary Practice route. Keep the shared 30-minute deadline, existing 30/60 completion XP and daily reward qualification. Archive the former random extended-review IDs; preserve saved completions, snapshots, XP and in-flight attempts without mapping those legacy completions to another curated level.

Stars, persistent personal bests, a new per-level attempt ledger, the proposed question-count/accuracy XP formula, daily question accumulation/cross-day replay changes and generated insights are deferred. Do not fabricate balanced later stages from the sign-heavy bank. Add future fixed, reviewed stages without a permanent maximum only when rules/control coverage and content evidence support their learning objectives.

**Rationale:** The primary journey is clearer and honest about actual coverage, while topic exploration, daily activity and saved historical data remain available. Archived identifiers prevent accidental loss or reinterpretation of progress; the fixed active path avoids presenting random compositions as curated levels.

**Alternatives considered:** Keep random extended sets as active guided levels; claim larger sets are harder; transfer old completion IDs to new definitions; remove access to Learn-topic practice; add stars/reward formula without explicit policy approval.

**Consequences:** No storage version change is required. Existing first-five level IDs/question sets remain stable; the previous extended IDs remain recognized for normalization and saved results. A legacy completion is shown separately and is replayable only from a retained question snapshot. The current five-level path is an introductory foundation, not a complete syllabus. Content gaps and the next authoring sequence belong in [LEARNING_FRAMEWORK](LEARNING_FRAMEWORK.md); current rewards remain authoritative in [GAMIFICATION](GAMIFICATION.md).

**Implementation:** Curated metadata and Practice-tab behavior are implemented locally. No new question content, star/personal-best schema, dependency, service or examination mode was added.

**Related:** ADR-017, [current PRD](prd.md), [architecture](ARCHITECTURE.md), [roadmap](ROADMAP.md).

## ADR-018: Proposed multi-mode assessment contracts and migration

**Date:** 16 December 2026. **Status:** proposed architecture for owner review; preparation authorised, runtime implementation not approved by this decision.

**Context:** The owner-supplied HMV source is structurally usable but lacks approved answers, explicit dataset/set identity, typed eligibility and reuse evidence. One active practice slot cannot represent independent mock sets safely.

**Proposal:** One policy-driven engine with legacy practice adapter, isolated ephemeral demo, versioned set/dataset/configuration identities, ordered general media references, fail-closed publication evidence, mock edit/deferred-feedback/section policies and mode-specific active/history ownership. Preserve v1 practice/guided state, IDs/deadlines and snapshots through a reviewed future v2 migration. Use two distinct synthetic set fixtures before real examination integration.

**Alternatives considered:** Separate runners/stores per mode; overwrite practice on mock entry; import raw JSON directly; force examination diagrams into sign IDs; apply 80% globally.

**Consequences:** Rights, authoritative configuration, exact retention/finalization ledger and mock reward policies remain review gates. Proposed initial mock XP is zero. Raw inputs stay in the owner-selected location and outside runtime manifests. Targeted EAS exclusions are proposed separately from deferred dependency stabilisation.

**Implementation status:** Contracts, migration, file-level sequence and acceptance design prepared in [EXAM_ENGINE](EXAM_ENGINE.md); no M4/M5 feature code, storage-v2 migration or source publication added. M3 / Issue #3 remains open.

## ADR-020: Continuous Quick Play, performance and first-completion daily activity

**Date:** 16 December 2026. **Status:** explicitly approved by the owner in three policy replies; implemented locally, validation in HANDOVER. Supersedes ADR-019's timer/reward/performance/daily deferrals, retaining its catalogue and legacy integrity decisions.

**Context:** Quick Play must support continuous road learning for learners and existing drivers. The bank cannot yet justify balanced advanced stages, and new reward/timing policy needed explicit confirmation.

**Decision:** Keep five immutable version-1 fixed foundation sets and archive old random review IDs. New guided attempts are untimed; save the level/objective/version and 5+5 reward-policy snapshot. First full submission earns `5 × questions + 5 × correct` once per stable level ID and unlocks irrespective of score. Track first/latest/best complete results, recorded attempt count, stars (<60%: 1; 60–79%: 2; 80%+: 3), latest correctness and the first mistake snapshot. Replays can improve best/stars but award no XP or daily credit.

Daily +25 XP requires five questions accumulated only across first-time full guided completions; free practice and replays on any day do not count. Do not reconstruct daily credit or XP during migration. Preserve earned XP/badges, legacy timed attempts/deadlines/policies, preferences and snapshots. Keep bounded ordinary history, but retain performance and completed-attempt IDs separately. New or edited question content needs exact evidence eligibility; reviewed insight framework remains empty and after-level only.

**Rationale:** Short learning sessions and correction-focused replay reward participation/performance without introducing an exam countdown, repeated reward farming or invented content. Explicit first-completion policy makes daily eligibility finite with today's small catalogue; communicate that honestly.

**Alternatives considered:** Keep 30-minute/30–60 guided policy; award daily credit for later-day replays; infer all-time performance from missing history; replace existing levels with newly mixed definitions; populate advanced stages with random or provisional questions.

**Consequences:** Additive normalized v1 fields and nullable guided deadlines preserve existing saves; old binaries are not guaranteed compatible with new saves on downgrade. Retained history seeds known performance only, not XP/completion/daily activity. Material content revisions need an identity/version review; completed IDs never earn another first-completion award. New ordinary full attempts still use 30/60 XP; insight-only rewards, points currency, new badges and mock rewards remain separate decisions.

**Boundary:** No dependencies, backend, Drive sync, source moves/deletions, sign-catalogue changes, HMV publication or M2 fixes. The separate Test 1 assignment is retained; no actual exam runner is present in this checkout. No commit/push until owner review.

**Related:** [learning](LEARNING_FRAMEWORK.md), [rewards](GAMIFICATION.md), [architecture](ARCHITECTURE.md), [assessment handoff](EXAM_ENGINE.md), [handover](HANDOVER.md).

## ADR-021: Examination demo and provisional Test 1

**Date:** 17 December 2026. **Status:** owner authorized a demo app with review before deployment; implemented locally, validation and remaining gates in HANDOVER. This supersedes ADR-018's runtime deferral and nested migration sketch, not its integrity/content-review principles. Earlier dated no-runtime statements describe their earlier checkpoints.

**Same-day owner refinement:** preserve Test 1 as supplied and offer a demonstration before each available paper starts. Implement an optional preparation step, explicit paper/demo association, validated route context and return/start handoff. Do not start a new exam timer during preparation/demo; an existing paper's original deadline keeps running. All 34 supplied candidate sign images were confirmed byte-identical to archive counterparts; retain original inputs and use existing runtime assets rather than deleting source copies. This does not change storage v2, rewards or content-publication gates.

**Context:** The requested Mock_Exam folder was absent; the owner confirmed the preserved Demo-Mock HMV source, requested Tests 1–6 per motorcycle/B/C objective, and clarified that examinations are available whenever learners feel ready. All 68 source answers remain unverified.

**Decision:** Reuse a single AssessmentRunner, QuestionCard and answer/scoring primitives for practice/demo/mock with explicit mode policy. Prompt the examination code without changing the learning preference. Provide independent set/version mock saves, deferred feedback, editable answers until submission/expiry, section results and separate history. Demo is untimed and volatile. Both exam modes earn zero learning rewards and preserve unfinished Quick Play. Only the supplied 64-question HMV Test 1 and four-question source demo enter the development preview; other papers remain source-pending. A narrow four-question legacy interface demo supports the other codes without claiming class-specific coverage.

Use additive storage v2 while retaining top-level practice ownership, original IDs/snapshots/deadlines and awards. Pin dataset/set/configuration/media identities, original illustration order and review flags. Keep a submitted-mock ID ledger beyond bounded history for stale-submission protection. Publication requires evidence; preview results always remain provisional. Review-before-deployment includes answer/category/applicability, current authoritative timing/targets, diagram/alt quality, reuse/attribution/privacy and bundle/upload scope. A development selection flag is not proof that statically imported assets are absent from production packaging.

**Alternatives considered:** Gate papers by practice progress; duplicate Test 1 across codes; invent later sets; inherit Quick Play rewards; overwrite current practice; present inferred keys as verified; relocate source inputs; perform deferred dependency repairs.

**Consequences:** Runtime behavior is reviewable locally without falsely clearing content or release gates. Planned six/code entries do not limit the registry or establish supplied datasets. Downgrade compatibility and long-term ledger retention are not guaranteed; current tooling/device/release gates remain open. No dependencies, backend, automatic Drive sync, original-source changes, ignore changes, Git writes or upload/deployment were performed.

**Related:** [EXAM_ENGINE](EXAM_ENGINE.md), [architecture](ARCHITECTURE.md), [rewards](GAMIFICATION.md), [roadmap](ROADMAP.md), [handover](HANDOVER.md).
