# Assessment engine and mock examinations

Updated: **17 December 2026**, `v1/dev` HEAD `8980ac8` plus preserved local changes. **Status:** shared practice/demo/mock behavior implemented locally; deployment and learner publication remain blocked on review. [HANDOVER](HANDOVER.md) records actual validation; [ADR-021](DECISIONS.md#adr-021-examination-demo-and-provisional-test-1) records owner authorization. Earlier contracts and the nested migration sketch are retained as a [historical proposal](review/refinement-2026-12-16/assessment-architecture-proposal.md), not a second active specification.

## Owner decisions and availability

The owner confirmed `data/Demo-Mock/` as the intended Test 1 input, requested target-code selection and Tests 1–6 for each motorcycle/light/heavy objective, and clarified that papers are available whenever learners feel ready. Exams have no progression lock, XP, stars, streak credit or game requirements. The owner authorized a demo app with content review **before deployment**; this does not verify provisional answers or grant reuse rights.

Only HMV Test 1 is supplied. The 18 selector entries represent the owner's planned six papers per code; they are not 18 datasets. Other papers remain disabled as Not yet added. Six is not an engine limit. The interface demonstration uses four existing published practice questions for Codes 1/2; heavy development sessions use the source's four demonstration questions. No second real paper or class-specific content was invented.

Learner Code 1 is motorcycle, Code 2 is light and Code 3 is heavy; driving Code B/C objectives are separate terminology. Existing `code1/code8/code10` storage IDs remain unchanged; not all heavy learners are pursuing Code 10. See [official learner categories](https://www.gov.za/services/driving-licence/apply-learners-licence) and [driving categories](https://www.gov.za/services/driving-licence/apply-driving-licence). Class claims in this particular source still require review.

## Routes and shared runner

Practice opens [the examination selector](../app/exams/index.tsx) at `/exams`. Every fresh visit prompts a code; this choice does not change the saved learning preference. The selected code lists its papers, demonstration and separate examination history. Starting needs no practice completion. Resume retains answers, position and the original deadline; explicit restart discards only that paper's saved attempt.

**17 December follow-up:** opening an available paper now shows a preparation step with its question count/timing and an optional demonstration. Learners can skip the demonstration and start the full paper directly. HMV Test 1 uses its four source demonstration questions; future supplied papers can name their own versioned demonstration, otherwise using the existing interface demo. Missing papers stay unavailable. No timed attempt exists until the full-paper Start action. Demo completion offers Start/Resume for that same paper; demo exit returns to its preparation. A saved paper's deadline continues during demonstration, and resume never replaces its answers or deadline.

Paper/version navigation context is validated against the catalogue, selected learner code and actual demonstration identity before offering a return/start action. It is route context only, not persisted examination state or a storage migration. Invalid/unavailable/mismatched return links cannot create a paper or enable pending content. A normal fresh examination visit still prompts for a code; a validated demonstration return restores its explicit paper/code without changing the learning preference.

[The examination route](<../app/exams/[id].tsx>) and [practice route](<../app/test/[id].tsx>) both use [AssessmentRunner](../components/assessment/AssessmentRunner.tsx), shared [QuestionCard](../components/ui/QuestionCard.tsx) and [answer transition/scoring helpers](../utils/assessmentCore.ts). Mode policy controls editing, feedback, timing and finalization. This extends the existing architecture without adding another package, backend or reward engine.

| Policy | Practice | Demonstration | Mock examination |
| --- | --- | --- | --- |
| Answers | Lock after immediate feedback | Editable; feedback after submission | Editable until deadline/submission; deferred feedback |
| Timing | New guided untimed; free/legacy retain 30 minutes | Untimed | Versioned configuration, absolute deadline |
| Exit | Saves active practice | Discards volatile demonstration | Saves independent paper; deadline continues |
| History | Existing practice/performance records | None; result exists only in memory | Separate bounded mock history |
| Rewards | [GAMIFICATION](GAMIFICATION.md) | Zero | Zero |

The active examination view is masked: correct answer, explanation and review keys are omitted before passing it to answer controls. A client-only offline bundle necessarily contains source keys; this is presentation isolation, not proctoring or a secure examination service. Answer-status review shows answered/unanswered states only. Mock submission always asks for confirmation; unanswered questions count as zero. Focus/foreground expiry finalizes the original saved paper without extending time. No background task or trusted clock service is claimed.

[Results](../app/exams/results.tsx) show section totals, targets and saved answer comparisons. An overall percentage cannot override a failed required section. Preview outcomes always say Provisional, even with all source suggestions matched. Review is paged one question at a time with an unanswered/mismatched filter, source IDs/pages, original illustrations and supplemental sign links. Demonstration results never become mock statistics.

## Actual contracts, identity and validation

[types/assessments.ts](../types/assessments.ts) owns the runtime contracts. [examEngine](../utils/examEngine.ts) validates definitions, snapshots, publication evidence, option bounds, categories, eligibility, timing, section counts, required targets and registered media before starting.

- Question identity is the JSON tuple `[datasetId, datasetVersion, questionId]`; set identity is `[setId, version]`. Option IDs and source IDs are retained alongside the existing numeric answer-control index.
- Each attempt deep-copies its set, configuration and full question/media snapshots. Version changes require a new immutable identity. Saved scoring uses the snapshot, not current catalogue wording/keys.
- Approved new sets require dated review evidence for the set, configuration and each question's answer, category, applicability, media and rights. Empty evidence, invalid keys/options/counts, missing assets and unsupported codes fail closed.
- A narrow legacy demonstration adapter uses pinned existing practice signatures, explicitly labelled legacy-published. It does not fabricate certification or approve new content.
- Development previews require the explicit preview policy. Production selectors and active/result views reject the provisional package. All preview questions/configuration retain pending review checks.
- Static image references include ID, version, SHA-256 and alt text. Registered bytes are pinned and checked in tests. A missing or mismatched retained asset blocks the active paper rather than substituting a candidate sign. Retain historical asset versions when revising content.

## Persistence and mode isolation

The same `k53-app-store` key now uses **version 2**. Migration is additive: preserve top-level `currentTest/testHistory`, completed levels/modules, first/latest/best snapshots, XP, badges, daily activity, preferences, IDs and exact practice deadlines. The earlier proposal to relocate practice under a nested assessments object was not adopted; keeping its ownership avoids a destructive rewrite. Old envelopes lacking examination fields gain empty defaults. Downgrades to older binaries are not guaranteed.

`mockAttempts` is keyed by set/version, allowing independently saved papers without consuming practice. `mockHistory` retains at most 100 immutable results; `submittedMockIds` survives history eviction to reject stale duplicate finalization. [examPersistence](../utils/examPersistence.ts) validates restored snapshots/results, removes stale active IDs already submitted and retains unknown-but-valid historical sets without consulting the current catalogue. Long-term ledger growth needs a separate retention policy.

`demoAttempt/demoResult` are volatile and excluded from persistence/hydration. Starting, answering, submitting, abandoning and replaying examinations do not call practice reward/progression actions. Practice statistics remain based solely on `testHistory`; examination history is reached separately from Practice/Progress. Confirmed learning reset clears both histories/active slots and retains setup/profile/vehicle as before. Driver Preview remains entirely separate.

## Test 1 adapter and provenance

[hmvTest1Preview](../data/hmvTest1Preview.ts) derives from the preserved original `data/Demo-Mock/hmv-test-01.json`. Dataset `owner-hmv-test-01@1.0.0`, mock set `hmv-test-01@1` and separate demonstration set identify that mapping without editing raw source IDs, wording, options, suggested answers or review flags. The adapter maps source rules/signs/controls to existing category IDs; this mapping remains unverified.

| Source property | Preserved preview behavior / outstanding review |
| --- | --- |
| 68 questions | Four demo; 64 mock in fixed source order |
| Mock sections | 28 rules, 28 signs, eight controls |
| Source configuration | 3,600 seconds; provisional section targets 22/28, 23/28, 6/8; not verified official rules |
| Answer status | 56 inferred_unverified, 12 needs_verification; all reviewRequired true |
| Eligibility | Source-level HMV / Code 3 claim only; question applicability awaits review |
| Explanation | No explanation invented; missing explanation clearly labelled unreviewed |
| Original diagrams | 39 pinned PNGs, ordered per question; question 13 is **13-2 then 13-1**, exactly as source |
| Related signs | 34 candidate paths across 28 questions; supplemental links, never replacements for examination diagrams |
| Repeated sign artwork | All 34 PNGs in Demo-Mock/images match the archive's corresponding relative paths and SHA-256 bytes; originals preserved, no duplicate runtime catalogue or copied assets added |
| Source catalogue | 963-record reference matches data/101; maintained data/roadSigns.json remains unchanged |

[ExamIllustrations](../components/assessment/ExamIllustrations.tsx) resolves original crops with enlargement and zoom controls. Small crops, quality, alt descriptions, transcription/page correspondence and candidate equivalence still need manual/instructor review. File presence, hashes and structural integrity do not establish correctness or reuse permission.

## Publication, packaging and next work

The source is enabled only through the development selector and prominently labelled **Provisional answers—not a verified pass result**. Review-before-deployment remains mandatory. The `__DEV__` selection gate **does not guarantee removal of statically imported source JSON/images from a production bundle**. Do not distribute or upload a release containing uncleared material. Packaging scope, existing public source notes/private-link review and ENG-002 exclusions need owner review under the separate M2 work; no original files, ignore protections or repository history were changed.

Before deployment: verify all answers, categories, class applicability, current authoritative examination timing/targets, diagram/alt quality, rights/attribution, source privacy and explicit publication evidence; audit bundle/upload contents; resolve engineering/security gates; exercise signed-device migration, background/resume and accessibility. No reliable official pass result, content completeness or production readiness is claimed.

Next intake should supply independently identified original papers with source/review/rights metadata. Preserve their originals under the [manual workflow](PROJECT_CONTEXT.md#manual-resource-workflow). Do not duplicate Test 1 across codes or fill missing papers with practice questions. Actual checks and limitations belong in [HANDOVER](HANDOVER.md); release gates in [PRODUCTION_READINESS](PRODUCTION_READINESS.md).
