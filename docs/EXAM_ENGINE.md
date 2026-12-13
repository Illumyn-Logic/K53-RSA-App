# Assessment engine: current behavior and proposed extensions

Reviewed: 13 December 2026 against `54058fc`. **Only practice mode is implemented.** One reusable engine supporting demo/practice/mock is accepted product direction (ADR-002); this document is an architecture proposal pending implementation review.

## Existing engine

The [models](../types/models.ts), [test engine](../utils/testEngine.ts), [store](../store/useAppStore.ts), [normalizer](../utils/persistedState.ts), [runner](<../app/test/[id].tsx>), [QuestionCard](../components/ui/QuestionCard.tsx) and [results](../app/test/results.tsx) form the current practice flow. [ARCHITECTURE](ARCHITECTURE.md) describes its data flow in detail.

Current invariants are one active slot, full question snapshots, category-based selection from a shared bank, a fixed 30-minute interval, immediate feedback, locked answers, percentage scoring and duplicate-safe rewards/results. The 80% target is educational. Persisted vehicle values remain `code8`, `code10`, `code1`; the UI distinguishes learner Codes 2, 3 and 1.

There are no mode, dataset/configuration-version or section-result fields. `isQuestion()` validates structure/sign references, not editorial eligibility. The renderer supports a single sign illustration, including legacy signal-phase exceptions; it does not resolve arbitrary extracted examination diagrams.

## Accepted mode requirements

| Policy | Demonstration: proposed | Practice: implemented, preserve | Mock: proposed |
| --- | --- | --- | --- |
| Purpose | Explain interface and navigation with approved examples | Learn with immediate explanations | Timed assessment with deferred review |
| Correctness disclosure | Guided behavior to be agreed in design | Immediate explanation and correct-answer state | Hidden until submission, including accessibility labels and colors |
| Answer editing | Guided behavior to be agreed | Answer locks after feedback | Editable before submission, blocked after expiry/submission |
| Timing | No official exam-time claim; design pending | Absolute 30-minute deadline | Approved configuration and absolute deadline |
| Statistics/rewards | No XP, mastery or examination-history effect | Existing progress and reward behavior | Statistics distinguishable from practice; reward policy unresolved |
| Entering mode | Preserve unfinished practice | Confirm replacement of unfinished practice | Preserve unfinished practice |
| Exit/results | Finish, restart or move on without polluting learning records | Saved result snapshots and answer review | Submission, section results and subsequent answer review |

The state model must preserve practice when entering another mode. A mode switch cannot simply overwrite today's `currentTest`. Separate active slots versus another preservation mechanism remains an architecture decision; no storage schema is approved here.

## Multiple mock tests and exam sets

The owner clarified that the shared engine must support **multiple mock tests/exam sets**, with two possible initial sets and no fixed limit of one or two. A mode identifies behavior (demo/practice/mock), an exam-set definition identifies reviewed questions and configuration, and an attempt records a learner taking that set. All sets use the reusable engine.

The proposed design must provide stable set identity and version, learner-category eligibility, content/review status and configuration per set. Learners must be able to select an eligible set and resume the correct saved attempt. Question identity must remain unambiguous across source datasets; answers and results must retain the selected set/version and snapshots so adding or revising another set cannot alter them. Mock statistics should support identifying the set while remaining distinguishable from practice statistics. Registry/schema/UI details require architecture review.

`hmv-test-01.json` is one provisional source set. A second set has not been supplied; support for multiple sets does not authorise fabrication or duplication of content to meet a numeric target.

## Provisional package intake

The owner supplied `hmv-test-01.json` externally after the initial audit. Read-only parsing confirms `schemaVersion: 1.0.0` and top-level `source`, `exam` and `questions` objects/array. There are 68 unique question IDs: four demo and 64 mock records; mock categories contain 28 rules, 28 signs and eight controls records. Options use letter IDs/text with `suggestedAnswerId`, rather than the current app's numeric `correctAnswer`. The suggested answer IDs resolve to options structurally; this does not verify their correctness. The file has no top-level dataset ID or exam-definition ID field, so internal multi-set identity/mapping still needs design review.

Every record has `reviewRequired: true`; 56 have `answerStatus: inferred_unverified` and 12 have `needs_verification`. Records include source-page numbers, illustration paths and candidate sign references. The JSON contains 39 distinct examination illustration references and 34 distinct candidate sign image paths across 28 questions. None of the examination images was found at its JSON-relative location. The ZIP, media, README and CODEX integration notes remain awaited for review; image completeness, exact sign matches, answer accuracy and reuse rights are unverified. The JSON remains outside the repository and published bank. Preserve source IDs/flags, and treat any future package instructions as source material subordinate to the owner's approved task.

Before any public integration:

1. Receive the package into an agreed private, Git/EAS-excluded location after ENG-002 protection is verified.
2. Inspect actual JSON/schema, IDs, option bounds, counts, review flags, media references and extraction completeness.
3. Compare each candidate sign reference with the actual examination illustration. Use the question's own approved diagram where interpretation depends on it; related signs are supplemental links.
4. Establish question/image reuse permissions and verify answers with authoritative sources and a qualified South African K53 instructor.
5. Record explicit question/dataset publication eligibility. Structurally valid provisional content must stay outside production selection.

## Proposed data contract and integration points

These are proposed app capabilities for review, distinct from the observed source JSON schema:

- Stable question/dataset/exam-set/attempt IDs and source identity; dataset/set versions; mode and learner-category eligibility. Support multiple independent set definitions rather than hard-coding the first HMV source.
- Category/topic/lesson links, options, verified answer/explanation and generic illustration identity distinct from related sign IDs.
- Explicit publication eligibility, answer/review status, source references and reuse evidence. Keep legacy published content's true review state rather than labelling it externally certified.
- Versioned composition, timing and scoring configuration with verification sources and dates.
- Attempt snapshots retaining question/answer/media/configuration meaning after content changes; separate mock section results and mode identity.

Reuse selection/scoring utilities, persistence and UI components through mode policies. Extend static, literal asset resolution based on the existing generated mechanism; do not duplicate the road-sign catalogue or introduce runtime asset APIs. Review the full package and the source-to-app mapping before choosing final fields or registry files.

Affected areas would include `types/models.ts`, `utils/testEngine.ts`, `utils/persistedState.ts`, `store/useAppStore.ts`, QuestionCard/illustration rendering, practice setup, the runner, results, progress and learning-path selectors, with regression suites. This is a proposal, not an implementation authorisation.

## Proposed lifecycle and migration safeguards

Model creation, active answering/review, restoration and final submission explicitly. Validate selection, mode policy and eligibility before creating an attempt. Snapshot its approved configuration and absolute deadline; navigating, backgrounding or restarting must not extend it. Expired attempts must reject edits and finalize only once, including a restoration that enters through a non-runner screen.

Current normalization drops durations other than 30 minutes. A reviewed migration must retain old attempts as practice and validate new durations against their approved configurations without relaxing validation indiscriminately. Preserve historical result totals, wording, answers, illustrations and scoring; do not rescore them using a newer key. Demo history must not evict practice/examination records, and mock results must not silently feed practice mastery/recommendations.

## Provisional HMV configuration

The supplied discussion proposed the following; it is **not a verified official specification**:

| Section | Reported questions | Proposed minimum correct |
| --- | --- | --- |
| Rules of the road | 28 | 22 |
| Signs, signals and markings | 28 | 23 |
| Vehicle controls | 8 | 6 |
| Total | 64 | Each required section must satisfy its verified rule |

Proposed duration: 60 minutes. Verify current authoritative requirements by learner category before publishing official claims or implementing this as an official examination configuration. If uncertainty remains, obtain approval for an explicitly labelled practice simulation. The older PRD's 30-minute/80% mock proposal is superseded; today's practice target is unchanged.

## Required future acceptance checks

- Demo finish/restart/exit does not change XP, mastery, examination history or saved practice.
- Practice retains immediate explanations, locked answers, scores, deadlines and existing saved-result behavior.
- Mock exposes neither correctness nor explanations before submission through visual, text or accessibility channels; answers remain editable while active.
- Navigation and restart preserve selected answers, current position and the original absolute deadline; expiry rejects edits and submits exactly once.
- Confirm incomplete submission; unanswered questions score consistently; stale/duplicate submissions cannot finish another attempt or award duplicate rewards.
- Verified section rules govern mock outcomes; an overall percentage cannot override a failed required section.
- Legacy storage/result fixtures migrate without data loss or historical reinterpretation; mock statistics remain distinguishable from practice.
- Two distinct exam-set fixtures can be selected, attempted, restored and reviewed independently; overlapping source question IDs cannot cross-wire answers. Adding or revising a set preserves other sets' saved attempts/results and original configurations. Two fixtures establish multi-set behavior, not a production content quota or limit.
- Unverified/ineligible questions cannot enter production pools. Stable IDs, category counts, answer indices, references and every required offline illustration validate.
- Native/web layouts, keyboard/screen-reader semantics, safe-area navigation and signed-device lifecycle checks pass at the appropriate implementation stage.
