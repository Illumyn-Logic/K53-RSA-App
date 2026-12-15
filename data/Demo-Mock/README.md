# K53-101 | HMV demo and mock exam seed

## Contents and sources
- [hmv-test-01.json](hmv-test-01.json): 4 demonstration questions + 64 mock questions, with A/B/C options, original numbering and source page.
- [mock-images/](mock-images/): 39 original illustrations cropped from the supplied TOP TEACH Computerised Learner’s Licence HMV Test 1 PDF (pages 2–12). Use these first for fidelity, including the numbered HMV controls. The mock test source is not an official question bank.
- [signs.json](signs.json): unchanged 963-record catalog from the existing [K53-101 asset archive](https://drive.google.com/file/d/1UGlO0uRfMDF2Y3wFTaDKekrdIsnrCJ0S/view?usp=drivesdk). The included `images/` folder contains only the 34 candidate sign files referenced by the mock dataset; install the full original archive for the learning library.
- [CODEX.md](CODEX.md): implementation brief and acceptance criteria.
- [illustration-preview.png](illustration-preview.png): visual contact sheet of mock crops.

## Data contract
`questions[]` includes `id`, `number`, `mode` (`demo` or `mock`), `category` (`rules`, `signs`, `controls`), `question`, `options[]` with stable A/B/C IDs, `suggestedAnswerId`, `answerStatus`, `sourcePage`, `illustrations[]`, `signAssetCandidates[]`, `reviewRequired`.

Resolve illustrations relative to this package root. Candidate sign entries reference the exact `id` and `image` from `signs.json`. These are related sign types, not validated image substitutions: some differ in numbers, orientation, composition, or context. Never swap an exam image automatically. A question can have zero, one or multiple illustrations. Preserve question 13's stacked sign order.

## Exam setup
The source shows a four-question untimed demonstration and a 64-question test with 60 minutes; the untimed demo is an implementation recommendation, not an asserted official rule. The results example lists rules 22/28, signs 23/28, controls 6/8. Each threshold must be met. The source does not label individual question categories; assignments are provisional and chosen to match those totals. The demo does not contribute to mock marks.

Recommended modes:
- Demo: four questions in original order, optional feedback after answering, next/back, then start a separate mock attempt.
- Practice: browse by category, immediate feedback, optional explanations after content review.
- Mock: fixed 64 questions in original order, 3600-second timer, single answer, review screen, submit confirmation, separate category results. Allow unanswered questions; score them as zero. Persist attempt locally and calculate remaining time from a stored deadline. Do not display suggested answers until submission.

Use local JSON and images for v1; no API is needed. Store attempt data separately from static content. Later migrate the catalog to PostgreSQL and image objects to Supabase Storage, retaining stable question and asset IDs and versioned datasets.

## Review gates
All answers are inherited from the earlier assistant-annotated letters-only PDF, not an official memorandum. 12 were marked orange and carry `needs_verification`; the other 56 remain `inferred_unverified`. All 68 records have `reviewRequired: true`. Do not present these as officially confirmed. In internal preview only, any score based on these answers must be labeled provisional. A reviewed answer key and category assignment are required before a production mock-exam result is advertised as reliable. Review source artwork, current South African standards, and reuse permissions for both the 2000 chart and TOP TEACH mock material before distribution. No permission or regulatory currency has been established here.
