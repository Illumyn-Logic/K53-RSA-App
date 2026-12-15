# Learning framework

**Purpose:** authoritative educational structure and progression. **Reviewed:** 15 December 2026. **Baseline:** `v1/dev` HEAD `2aa9f16` plus local UI/UX implementation. **Status:** implemented foundations with accepted expansion and explicit gaps. Related: [PRD](prd.md), ADR-008/009 in [decisions](DECISIONS.md), [assessment engine](EXAM_ENGINE.md).

## Common foundation

Recommend **Road Signs, Signals & Markings → Rules of the Road → Vehicle Controls** for every primary vehicle objective. Visual recognition provides a concrete starting point; rules explain behaviour and interactions; controls connect that understanding to a vehicle. This is an educational sequence, not an official mandated syllabus or a locked prerequisite chain.

This direction supersedes the earlier light-vehicle-first learning policy. The code's `code8` default/fallback remains for compatibility; it does not give light vehicles priority over the shared foundation. Do not silently rewrite existing preferences.

Shared knowledge does not mean every sign or restriction applies identically to every vehicle. Identify depicted classes, supplementary plates, conditions and class-specific rules; retain vehicle notes and source evidence. Learners can begin with any topic or revise one they already know.

## Organisation and actual coverage

| Educational concept | Current implementation | Expansion boundary |
| --- | --- | --- |
| Learning area / category | Three ordered categories in [learningPath](../utils/learningPath.ts), source IDs in [categories.json](../data/categories.json) | Preserve stable category IDs; broader areas require reviewed taxonomy |
| Chapters / lessons | [roadRules.ts](../data/roadRules.ts): six chapters, 18 lessons with takeaways, rules, scenarios, misunderstandings and source links | Coverage is not a complete current regulatory syllabus |
| Topics | [topicMap.json](../data/topicMap.json) groups resource topics | Not a per-question topic ID/filter or granular mastery model |
| Objectives | Lesson takeaways and explanatory copy; motorcycle module descriptions/steps | A typed objective/competence registry is not implemented |
| Illustrations | 956 maintained sign images; [roadSigns.json](../data/roadSigns.json), review ledger and generated asset mapping | Preserve exclusions, original provenance and legacy signal-question rendering |
| Examples / self-checks | Rules scenarios with revealable explanations; local UI state only | No score, XP or inferred competence from revealing an answer |
| Controls | Two shared introductory review notes; class browsing in [category route](<../app/study/[id].tsx>) | Full light/heavy/motorcycle controls curriculum is not complete |
| Motorcycle reading | Seven [authored modules](../data/motorcycleModules.json), accessible through [motorcycle](../app/motorcycle.tsx) | Saved reading completion is not practical assessment; preserve these authored modules |
| Practice questions | 92 published questions: 87 signs / 3 rules / 2 controls, selected through [testEngine](../utils/testEngine.ts) | Shared vehicle pool; no claim of balanced or category-specific exam coverage |
| Related resources | Official links, learner guide, lesson/sign connections and [resources](../data/resources.json) | External links need connectivity; provenance is not endorsement or instructor approval |

The category → chapter/topic → lesson/objective → illustration/example → question relationship is an educational model. Not all relationships are typed or persisted today. Future question/topic links, content versions and editorial states belong in an approved schema review, not inferred fields silently attached to legacy content.

## Vehicle personalisation and exploration

The three high-level classes are motorcycle, light motor vehicle and heavy motor vehicle. Legacy stored values are `code1`, `code8`, `code10`; learner categories are displayed separately. A heavy objective may lead to different eventual driving licence codes; do not equate the class with only Code 10/C1.

Onboarding, Profile and the explicit Learn route selector update the primary preference. It currently influences displayed route context, rules notes, the initial controls class and motorcycle recommendations. Quick Play labels an attempt with its temporary class, but the shared pool is not class-filtered. Controls browsing and Driver Preview selection are local state and do not overwrite the primary preference. Motorcycle reading modules remain reachable for all preferences.

Accepted future direction includes more class-specific material and eligible examination suggestions. Those suggestions cannot be represented as implemented while set definitions and reviewed category eligibility are absent.

## Progression and revision

[getLearningPath(history)](../utils/learningPath.ts) creates the ordered foundation, recommends the first unpractised category, then the lowest-scoring available category once all are practised. [categoryStats](../utils/progress.ts) uses actual question-weighted results, including mixed sets with snapshots. Untouched categories have null scores rather than invented zeroes. These are category practice indicators, not a full mastery model.

Home resumes the exact unfinished practice when one exists; otherwise it offers the recommended learning category. Reading location/progress within every sign/rules lesson is not persisted as a universal continue-learning feature. Topic cards and source links stay open regardless of prior completion. Related practice enters Quick Play with a category configuration; arbitrary subtopic drills and incorrect-answer-only selection remain future work.

Module reading completion, question count, XP and practice targets support participation and revision. They do not establish understanding, practical skill, examination readiness or competence. Future mastery indicators need defined evidence, content coverage and validation rather than a new percentage label alone.

## Continuous learning and practical expansion

Licensed drivers and refreshers can already browse shared knowledge. Future professional-driver, practical-test and additional-category pathways should reuse the foundation while identifying relevant class-specific restrictions, objectives and evidence. [DRIVER_MODULES](DRIVER_MODULES.md) defines the proposed practical framework; the existing Driver Preview does not record progress or instruct official manoeuvres.

## Content quality and versioning

Preserve original source IDs, metadata and review flags. `data/101/signs.json` remains the canonical supplied extraction; `data/roadSigns.json` is the maintained app catalogue, with [signReview.json](../data/signReview.json) and the generated static asset map. The older reference chart is source history, not a competing catalogue to import.

Use [sign provenance](SIGN_LIBRARY_CONTENT.md) and [rules editorial sources](ROAD_RULES_CONTENT.md) for what was actually inspected, corrected or excluded. These are dated editorial records, not blanket regulatory currency, instructor certification or reuse permission. Historical manuals may be superseded by current regulations; verify legal/examination requirements against current authoritative South African sources when publishing changes.

Before new material enters production, establish provenance, rights, answer/explanation review, accurate class applicability, illustration accuracy and explicit question/dataset publication eligibility. Provisional answers, inferred categories, candidate sign matches and uncleared images must remain outside production pools. Appropriate instructor review is required for practical guidance and release content.

Current saved questions/results preserve wording, options and answers as snapshots. Generic content-versioned media, typed learning objectives and dataset/configuration versions are proposals under [EXAM_ENGINE](EXAM_ENGINE.md), not existing schemas. Future content changes must not rescore or reinterpret historical attempts. Open coverage/review issues remain in [ROADMAP](ROADMAP.md).
