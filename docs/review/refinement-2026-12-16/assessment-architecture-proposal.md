# Historical assessment architecture proposal — 16 December 2026

Non-normative snapshot retained before ADR-021 implementation. Status and current contracts belong in [EXAM_ENGINE](../../EXAM_ENGINE.md); future/unimplemented statements below describe the earlier checkpoint. No source publication approval is implied.

# Assessment engine: current behavior and proposed extensions

Updated: 16 December 2026 against working `v1/dev` HEAD `8980ac8` plus pending refinements. **Only practice mode is implemented**, presented as guided/free Quick Play. Test / Mock Examination is an honest Coming soon entry. One reusable engine supporting demo/practice/mock is accepted direction (ADR-002); this assignment prepares M3 architecture for review, with M4/M5 runtime implementation still future.

Resource workflow reviewed 16 December 2026 at `v1/dev` HEAD `8980ac8`; the runtime description above retains its earlier implementation-review date. **Purpose:** authoritative assessment contracts and mode boundaries. **Status:** existing practice described from code; new modes/set/configuration schemas are proposals pending M3 review. M4 examination demonstration and M5 multiple mocks remain future implementation. Related: [PRD](../../prd.md), [gamification](../../GAMIFICATION.md), [decisions](../../DECISIONS.md).

## Product terminology and technical identities

| Term | Relationship / status |
| --- | --- |
| Quick Play | User-facing name for the implemented educational practice engine; not a new mode/schema |
| Topic practice | Category/mixed configuration within Quick Play today; arbitrary lesson/subtopic filtering remains future |
| Daily Quick Play | Five-question mixed setup entry and submission-based reward qualification; not a separate engine or attempt type |
| Test — Mock Examination | Unavailable entry in Practice today; future mock mode, not a relabelled immediate-feedback set |
| Examination demonstration | Future guided learner-assessment mode, with no XP/mastery/examination-history impact |
| Driver Preview | Implemented practical-pathway presentation only; unrelated to examination demonstration or mock mode |
| Examination set | Future independent identified/versioned definition of reviewed content and configuration; not a mode or attempt |
| Assessment configuration | Future versioned composition/timing/scoring/eligibility policy; current practice only has its fixed deadline/goal |
| Attempt / result | One taking/submitting activity and its snapshots; current `CurrentTest`/`TestResult` lack mode/set/configuration versions |

All future learner assessment modes extend the same architecture. The Drivers module/report proposal belongs in [DRIVER_MODULES](../../DRIVER_MODULES.md), not this assessment contract.

## Existing engine

The [models](../../../types/models.ts), [test engine](../../../utils/testEngine.ts), [store](../../../store/useAppStore.ts), [normalizer](../../../utils/persistedState.ts), [runner](<../../../app/test/[id].tsx>), [QuestionCard](../../../components/ui/QuestionCard.tsx) and [results](../../../app/test/results.tsx) form the current practice flow. [ARCHITECTURE](../../ARCHITECTURE.md) describes its data flow in detail.

Current invariants are one active practice slot, full snapshots, fixed curated guided questions or bounded free topic selection, immediate feedback and locked answers. New guided attempts are untimed; saved legacy/free attempts retain exact 30-minute deadlines. Guided version/objective snapshots and performance records are implemented; mode/set/configuration identities remain unimplemented. The 80% target is educational.

There are no mode, dataset/configuration-version or section-result fields. `isQuestion()` validates structure/sign references, not editorial eligibility. The renderer supports a single sign illustration, including legacy signal-phase exceptions; it does not resolve arbitrary extracted examination diagrams.

ADR-020 adds guided 5+5 first-completion XP, best/stars, correction records and daily accumulation from first completions only. [GAMIFICATION](../../GAMIFICATION.md) owns exact policies. The practice storage envelope remains version 1 with explicit compatibility normalization; a future mode migration must carry these new fields too. Future demo/mock must never inherit guided rewards or consume unfinished practice.

## Accepted mode requirements

| Policy | Demonstration: proposed | Practice: implemented, preserve | Mock: proposed |
| --- | --- | --- | --- |
| Purpose | Explain interface and navigation with approved examples | Learn with immediate explanations | Timed assessment with deferred review |
| Correctness disclosure | Guided behavior to be agreed in design | Immediate explanation and correct-answer state | Hidden until submission, including accessibility labels and colors |
| Answer editing | Guided behavior to be agreed | Answer locks after feedback | Editable before submission, blocked after expiry/submission |
| Timing | No official exam-time claim; design pending | New guided untimed; historical/free attempts keep absolute 30-minute deadline | Reviewed configuration and absolute deadline |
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

Every record had `reviewRequired: true`; 56 had `answerStatus: inferred_unverified` and 12 had `needs_verification`. Records included source-page numbers, illustration paths and candidate sign references: 39 distinct examination illustrations and 34 candidate sign paths across 28 questions. Images were not found at the JSON-relative paths during that earlier external inspection.

### Local package inspection: 16 December 2026

The owner deliberately transferred the package to `data/Demo-Mock/`, now tracked at `8980ac8`. Read-only inspection confirmed schema 1.0.0, 68 unique IDs, four demo and 64 mock records, three options per record and suggested-answer IDs resolving to options. The mock has 28 rules, 28 signs and eight controls records. All questions retain review flags and the 56/12 answer-status split. All 39 distinct illustration paths and 34 candidate sign paths exist locally. These checks establish structural integrity and file presence, not answer accuracy or diagram equivalence.

The package contains the question JSON, 39 original question crops, 34 candidate sign images, a 963-record source sign catalogue, a contact sheet and README/implementation notes. It can support future offline assessment design, original illustration resolution and traceable source-to-app mappings. Keep its source catalogue as reference; `data/roadSigns.json` remains the maintained application catalogue. No references to this package were found in inspected app/component/store/utility TypeScript sources; no demo/mock runtime was implemented here.

The comprehensive read-only `node scripts/review-exam-package.cjs` audit additionally confirmed nonblank prompts/options, A/B/C IDs, positive source-page numbers, sequential numbering within each mode, safe existing media paths and positive PNG header dimensions. No normalized duplicate prompt-and-option pairs were found; this is not a semantic-duplicate or transcription review. `hmv-13` has two ordered illustrations; preserve that order. Every candidate ID exists in the maintained catalogue, but visual equivalence is unverified. The 963-record source index is byte-identical to `data/101/signs.json`; no replacement catalogue is needed.

| Review area | Finding / publication implication |
| --- | --- |
| Dataset/set identity | Source schema 1.0.0, no explicit dataset/set ID or content version; immutable application identities need a derived mapping |
| Question/category structure | 68 unique IDs, 4 demo/64 mock; mock 28/28/8 categories are explicitly provisional in source metadata |
| Vehicle eligibility | Source claims HMV / Code 3; no typed per-question learner-code eligibility; requires review |
| Provenance | Title, source PDF filename, assistant-inferred answer-key filename, source page and sign-library reference recorded; original named PDF is not in this package, so transcription/page correspondence was not established |
| Answers | 56 `inferred_unverified`, 12 `needs_verification`, all `reviewRequired`; resolving references do not establish correctness |
| Media | All references exist and PNG headers validate; cropping/legibility/meaning, multi-image composition and candidate equivalence need visual/content review |
| Distribution/rights | GitHub metadata confirms public repository; 78 package files already tracked at `8980ac8`. No reuse evidence established by this audit. Source README contains a Drive resource URL; owner review of public source notes and distribution scope is required without propagating that URL |
| Development versus learning | Retain original package in place for design/review; source/derived mappings are separate from eligible runtime manifests. No source question joins Quick Play or a mock selector |

Git/EAS protection review: Git ignores dependencies, builds, caches and credentials, but already-tracked inputs remain public regardless of ignore rules. EAS currently excludes `data/_/`, `data/101/` and top-level `data/*.md`/PDFs, but not this nested package or the SNA JSON. **Targeted proposal only:** add `data/Demo-Mock/` and `data/sna-practice.json` to `.easignore`, preserving selected source files in Git and their owner-chosen location. Review private links/rights before further distribution; adding `.gitignore` entries would not remove tracked history. Verify archive scope locally under M2 tooling approval before any upload; do not change repository visibility, rewrite history or initiate cloud work. No ignore file was changed by this assignment.

Preserve the original material and provenance in the owner-selected location. Package instructions and later backend suggestions are development inputs subordinate to the approved task; their presence does not authorise implementation. Follow the [manual resource workflow](../../PROJECT_CONTEXT.md#manual-resource-workflow) and amended ADR-016. No automatic Drive sync, deletion or relocation follows from receipt. Repository tracking and learning publication have distinct review states.

Before learner integration or further source distribution:

1. Record intended reference, repository, runtime and upload scope. Preserve selected source inputs in place; review privacy/reuse for distribution and build exclusions under ENG-002 separately.
2. Complete question/media extraction and visual review beyond the structural checks above; preserve source IDs, suggested answers and review flags in any derived mapping.
3. Compare each candidate sign reference with the actual examination illustration. Use the question's own approved diagram where interpretation depends on it; related signs are supplemental links.
4. Establish question/image reuse permissions, attribution and distribution scope; verify answers and current examination requirements with authoritative sources and a qualified South African K53 instructor.
5. Record explicit question/dataset publication eligibility. Structurally valid provisional content must stay outside production selection.

## Proposed data contract and integration points

**Prepared 16 December 2026 for M3 / Issue #3; proposed, awaiting owner/architecture review.** The current application still implements practice only. The guided starter path is a configuration of that practice engine, not examination mode or a second engine. No contracts below were added to runtime models as part of this proposal.

### Identity, content and publication contracts

The following TypeScript sketches describe the proposed required fields. They are design examples, not source-package imports or official examination definitions.

```ts
type AssessmentMode = 'practice' | 'demo' | 'mock';
type LearnerCode = 1 | 2 | 3; // Separate from persisted code1/code8/code10.
type CategoryId = 'road_signs' | 'road_rules' | 'vehicle_controls';
type QuestionRef = { datasetId: string; datasetVersion: string; questionId: string };
type Evidence = { referenceId: string; reviewedOn: string; reviewerId: string };
type ReviewCheck = { status: 'pending' | 'verified' | 'rejected'; evidence: Evidence[] };
type PublicationReview = {
  state: 'draft' | 'in_review' | 'approved' | 'withheld';
  answer: ReviewCheck; category: ReviewCheck; vehicleEligibility: ReviewCheck;
  media: ReviewCheck; rights: ReviewCheck;
  approval?: Evidence;
};
type AnswerOption = { id: string; text: string };
type MediaAsset = {
  id: string; version: string; sha256: string;
  registryKey: string; // Literal local asset mapping, never a runtime arbitrary path.
  alt: string; sourceReferenceId: string; sourcePage?: number;
  rights: ReviewCheck; visualReview: ReviewCheck;
};
type AssessmentQuestion = {
  ref: QuestionRef; prompt: string; options: AnswerOption[];
  correctOptionId: string; explanation: string;
  category: CategoryId; objectiveIds: string[]; learnerCodes: LearnerCode[];
  media: { assetId: string; assetVersion: string }[]; // Ordered; supports zero/many.
  relatedSignIds: string[]; // References to data/roadSigns.json, never replacements.
  source: { referenceId: string; page?: number; originalQuestionId: string };
  review: PublicationReview;
};
type AssessmentDataset = {
  id: string; version: string; title: string; sourceReferenceIds: string[];
  questions: AssessmentQuestion[]; assets: MediaAsset[];
  review: { state: 'draft' | 'in_review' | 'approved' | 'withheld'; approval?: Evidence };
};
type ExamConfiguration = {
  id: string; version: string; durationSeconds: number | null;
  sections: { id: CategoryId; questionCount: number; required: boolean; minCorrect: number }[];
  verification: ReviewCheck;
};
type ExamSet = {
  id: string; version: string; title: string; mode: 'demo' | 'mock';
  learnerCodes: LearnerCode[]; questionOrder: QuestionRef[];
  configuration: ExamConfiguration;
  publication: { state: 'draft' | 'approved' | 'withheld'; approval?: Evidence };
};
```

IDs are stable within their documented scope. A question key is the encoded tuple `(datasetId, datasetVersion, questionId)`; a set key is `(setId, setVersion)`. Use tuple encoding rather than ambiguous separator concatenation. Option IDs remain stable within the question snapshot. Updating a dataset/set/configuration creates a new immutable version; never silently edit a version used by saved attempts. A catalogue may contain any number of independently identified sets; no one/two-set constant defines it.

`hmv-test-01.json` currently has no dataset/set ID; a future adapter would assign reviewed internal identities without changing its original `hmv-*`/demo IDs, wording or flags. Its `rules/signs/controls` categories need an explicit reviewed mapping to existing category IDs. `HMV / Code 3` is a source-level claim, not verified per-question learner eligibility. No inference of Code 1/2/3 applicability is allowed from stored vehicle names alone.

The loader must fail closed for new production content: dataset and set approvals, each question's applicable review checks, media rights/visual checks, eligibility and configuration verification need evidence, not just an `approved` string. Validate unique IDs/options, resolving answer keys, nonblank explanations/alt text, safe registered media, ordered references and matching section counts. Reject missing/mismatched versions, duplicate question references, impossible thresholds and unapproved media. Evidence references must be suitable for the repository; private Drive URLs and private reviewer details stay in the master collection.

Legacy published practice is handled through an explicit legacy adapter using its existing review state. Do not manufacture an approved review record for old questions or require a new certification field to restore old snapshots. The raw HMV package remains a development input outside all production selectors; source membership in Git does not bypass this gate.

### Attempt, result and mode policies

```ts
type AssessmentAttempt = {
  id: string; mode: AssessmentMode; set?: { id: string; version: string };
  vehicleType: VehicleType; learnerCode: LearnerCode;
  configurationSnapshot: ExamConfiguration;
  questions: QuestionSnapshot[]; // Full wording, options, answer/explanation and media identity.
  answers: (string | null)[]; currentIndex: number;
  startedAt: number; expiresAt: number | null;
  status: 'active' | 'submitted'; guidedLevelId?: string;
};
type QuestionSnapshot =
  | { origin: 'reviewedDataset'; content: AssessmentQuestion; mediaSnapshots: MediaAsset[] }
  | { origin: 'legacyPractice'; content: Question; legacySignId?: string; legacyQuestionId: string };
type SectionResult = {
  id: CategoryId; total: number; answered: number; correct: number;
  required: boolean; minCorrect: number; passed: boolean;
};
type AssessmentResult = {
  id: string; attemptId: string; mode: 'practice' | 'mock';
  set?: { id: string; version: string };
  finalizedAt: string; reason: 'submitted' | 'expired';
  vehicleType: VehicleType; learnerCode: LearnerCode;
  configurationSnapshot: ExamConfiguration;
  questions: QuestionSnapshot[]; answers: (string | null)[];
  sections: SectionResult[]; total: number; correct: number; percentage: number;
  outcome: 'practice' | 'passed' | 'failed';
};
```

`VehicleType` and `Question` above refer to existing models. Legacy numeric answer indices map to snapshot-local option IDs such as `legacy-option-0`; retain the original numeric arrays/content in the legacy payload so reverse review is lossless. Legacy `TestResult` entries without full snapshots remain summary-only wrappers containing the original result; do not fabricate `AssessmentResult` content, configurations or media for them.

| Mode | Answer/feedback policy | Active/history ownership | Rewards/statistics |
| --- | --- | --- | --- |
| Practice / Quick Play | Fixed curated guided or bounded free topic configuration; immediate feedback/locked answers; new guided untimed, legacy/free timed | One active practice slot; bounded history plus guided performance ledger | Current pinned completion policy; daily first completions only |
| Examination demo | Proposed editable answers, untimed (`expiresAt = null`); instructional feedback allowed by reviewed demo config | Separate in-memory demo slot, discarded on exit/restart; no persisted result | No XP, mastery, practice/mock history or statistics |
| Mock | Editable until submission/deadline; feedback and keys withheld until finalized | Active mock slots keyed by encoded set/version; separate mock history | Section results; no practice recommendation pollution. Initial mock XP proposal is 0, requiring approval |

One transition/scoring core accepts the mode policy and immutable snapshots; store adapters own persistence and reward dispatch. Reuse the existing runner/QuestionCard through policy props, not copied mode-specific runners. For mocks the active view model omits correct option/explanation/correctness styling from both rendered and accessibility output; merely hiding an answer label is insufficient. This remains an offline learning tool, not a secure examination delivery system: bundled answer data can be inspected outside the UI.

Mock submission treats unanswered entries as incorrect. Each section compares its correct count with the snapshotted minimum; overall pass requires every required section to pass. An aggregate percentage never overrides a failed required section. Validate actual selected question allocations against configuration before starting. The provisional HMV values below are input evidence only, not an approved production configuration.

### Implementation sequence and acceptance fixtures

1. Review this proposal and source/publication gates; agree mock rewards, retention, eligibility and configuration evidence.
2. Add reviewed contracts/validators and **synthetic test-only** datasets. Implement a legacy practice adapter without changing practice rendering or reward semantics.
3. Add immutable asset manifests and set catalogue validation; no raw package import. A new set must require an explicit eligible catalogue entry.
4. Implement/validate storage migration and mode-aware transitions under regression tests before learner-facing mode routes.
5. M4: isolated demo UI after content approval; M5: independent mock selection, runner policy, section results and history. Preserve five tabs and existing practice entry.

File-level responsibilities: `types/models.ts` for shared contracts; `utils/testEngine.ts` for common validation/transition/scoring; `utils/persistedState.ts` and the store for migration, slot routing and atomic finalization; QuestionCard/QuestionIllustration for view policy and ordered media; Practice, runner/results and Progress for mode-specific entry/results/selectors. Implementation file names for new helpers/registries remain a review choice. No new service or dependency is required.

Synthetic fixture A (`synthetic-set-a@1`, Code 2, 120 seconds) and B (`synthetic-set-b@1`, Code 3, 180 seconds) should each reference separate synthetic dataset identities, intentionally sharing a local question ID `q1` with different options/keys. Use invented non-road facts and a synthetic local diagram; label every fixture test-only. Exercise independent selection, active slots, answer edits, deadlines and result snapshots; changing A must not change B. Add a section case with a high aggregate and one failed required section, and negative tests for unapproved records/missing media. These are design examples; no production second set or real examination content is invented.

## Proposed lifecycle and migration safeguards

**Proposed future storage version 2, not implemented.** Current storage remains version 1, with the additive guided-path fields documented in [architecture](../../ARCHITECTURE.md). Do not apply a migration during architecture preparation.

1. Read the existing `k53-app-store` envelope through serialized storage and the current v1 normalizer. Preserve both valid legacy 30-minute attempts and new untimed guided policy/snapshots, setup/profile, stored vehicle IDs, XP/streak/badges, module/completion IDs, performance/attempt/mistake records and daily first-completion activity. Never reward during hydration or infer completions from XP. ADR-020 supersedes this proposal's original timed-only v1 assumption.
2. Proposed v2 moves practice into `assessments.active.practice`, with `active.mocks` keyed by set/version. Keep the demo slot outside persisted state. Preserve each active ID, original question ID, option/answer mapping, category, vehicle, current index, numeric start/absolute deadline and optional guided-level ID. Missing mode on v1 means practice only; missing set/version means legacy provenance, never a guessed exam identity.
3. Wrap existing `TestResult` values as legacy practice results retaining all original fields. Preserve percentage, totals, ISO date, duration, weak areas and any valid review snapshots unchanged. Keep legacy S2/S3 single-phase rendering via original question/sign IDs. New ordered media snapshots include immutable version/hash and their static resolution; keep assets needed by retained results instead of replacing their files in place.
4. New attempts snapshot duration and section configuration. Validate positive safe durations for timed modes, null only for approved untimed demo, array alignment, option bounds, reference identity and deadline arithmetic. Do not relax v1 validation to accept arbitrary durations. Refuse corrupt new attempts individually with recovery UI; avoid resetting unrelated practice/progress.
5. Creation/edit/navigation/submission transitions require the target mode, set key and expected attempt ID. Edits after a deadline are rejected. A single atomic store update creates the result, clears only its own active slot and applies the mode's allowed effects. Record finalized attempt IDs independently of visible history retention; preserve them when clearing history so a restored submitted ID cannot reward again. Size/retention of this ledger requires review before implementation.
6. After hydration, reconcile expired mock slots before editing or displaying active questions, even if Home is the entry screen. Use their original deadlines and finalize once. Preserve current practice expiry semantics (finalization on runner focus/reopen); entering demo/mock itself must not mutate or consume practice. A broader practice expiry sweep would be a separate policy change. Demo exit/restart touches its own ephemeral slot only.
7. Keep practice history capped at its existing 100; proposed mock retention is separately configurable and must not evict practice. Practice recommendations read only practice results. Mock aggregate/section statistics read only mock results and retain set/version/vehicle distinction; no unified percentage masquerading as mastery. Exact mock retention and deletion UX need owner review.
8. Exercise migration with empty/malformed v1, history with and without snapshots, old signal questions, saved guided levels and unfinished attempts, repeated restoration, expired mocks and two independent set fixtures. Verify storage-write failure recovery through the existing queue. Never run automatic resets, historical rescoring or retroactive reward removal.

Proposed UX: Practice → examination introduction/demo or eligible mock-set chooser → existing runner with mode policy → confirmation/expiry → mode-labelled results/review. Entry must leave unfinished Quick Play untouched and explain its continuing timer. No final route names or enabled mock buttons are introduced by this proposal.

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

## Continuous-learning handoff and Test 1 boundary: 16 December 2026

The new brief explicitly retains the separately authorised HMV Test 1 integration. The inspected working tree still contains no implemented demo/mock catalogue or Test 1 runner; no such work was deleted or replaced here. Carry guided snapshots/reward policies, nullable deadlines, completion IDs, performance/mistake records and daily credit through the separate mode migration. Entering Test must preserve unfinished Quick Play; demonstration remains zero-reward and mock history/scoring separate. No raw HMV question was imported into Quick Play. End-to-end Test 1/mode-isolation validation requires the actual separate implementation and approved content/configuration; it is not claimed by this refinement.
