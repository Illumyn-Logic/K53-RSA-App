# Learning framework

**Purpose:** authoritative educational structure and progression. **Reviewed:** 16 December 2026. **Baseline:** `v1/dev` HEAD `8980ac8` plus pending refinements. **Status:** implemented common foundation and curated five-level Quick Play starter; later stages and content-coverage work remain proposed/gated. Related: [PRD](prd.md), ADR-008/009/017/019 in [decisions](DECISIONS.md), [assessment engine](EXAM_ENGINE.md).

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

Current saved questions/results preserve wording, options and answers as snapshots. Guided attempts now also save level/version/objective identity, with first/latest/best performance records. General examination media/dataset/configuration contracts are implemented under [EXAM_ENGINE](EXAM_ENGINE.md), with development-only provisional content; a universal typed objective registry remains proposed. Future changes must not rescore or reinterpret historical attempts.

## Content coverage and development sequence: 16 December 2026

**Proposed authoring plan, not new published questions or verified regulatory changes.** The current 87 signs / 3 rules / 2 controls bank is unchanged. The matrix maps only the three questions in the road-rules category to the 18 existing lesson IDs. Related sign questions and revealable scenarios may reinforce a lesson, but do not establish complete assessed coverage. Objective IDs below are proposed as `rr.<lesson-id>.01`; no runtime objective registry was introduced.

| Chapter / existing lesson ID | Proposed assessable objective | Current road-rules question | Main assessment gap |
| --- | --- | --- | --- |
| Share the road / `entering-a-road` | Choose a safe entry/crossing decision using visibility and other road users | None | Gap judgement and obstructed view scenarios |
| Share the road / `keeping-left` | Distinguish lane/shoulder use and safe lane changes | None | Lane choice, markings and conditional exceptions |
| Share the road / `signals-and-priority` | Interpret intentions and prioritise lawful directions | None | Officer/emergency instruction scenarios; distinguish signalling from priority |
| Speed and space / `speed-limits` | Select the applicable limit and adjust for conditions | `q002`, general urban limit only | Posted/class-specific/conditions cases; current-source review required |
| Speed and space / `following-distance` | Explain safe separation and when it must increase | `q003`, one recognition item | Conditions, class context and reasoning rather than memorisation |
| Speed and space / `overtaking` | Identify safe/permitted passing and cancellation decisions | None | Sightlines, markings, prohibited situations and exceptions |
| Junctions / `stops-and-traffic-lights` | Choose safe action under stop/signal control | `q001`, red-light meaning only | Arrival order, turns, obstruction and changing signal scenarios |
| Junctions / `traffic-circles` | Distinguish circle controls and priority decisions | None | Circle/mini-circle comparison and approach examples |
| Junctions / `pedestrians-and-animals` | Identify yielding and hazard responses | None | Crossing/visibility/animal scenarios |
| Stopping/freeways / `stopping-and-parking` | Distinguish a permitted stop from parking restrictions | None | Context and exceptions, without relying on hazard lights |
| Stopping/freeways / `parking-distances` | Apply reviewed distance measurements to diagrams | None | Reference points and crossing-side interpretation |
| Stopping/freeways / `freeways` | Choose safe joining, lane and emergency actions | None | Entry/exit, breakdown and prohibited-use cases |
| Ready to drive / `lights-and-visibility` | Choose visibility equipment/actions for conditions | None | Appropriate lights, glare and visibility scenarios |
| Ready to drive / `vehicle-condition` | Recognise defects affecting safe vehicle use | None | Brakes/tyres checks and vehicle applicability |
| Ready to drive / `passengers-and-restraints` | Select appropriate reviewed passenger protection | None | Class/age/restraint conditions; currency review before numeric claims |
| Responsibility / `distraction-and-impairment` | Identify fitness/distraction decisions and restrictions | None | Current law versus proposed amendments; avoid unverified thresholds |
| Responsibility / `breakdowns-and-collisions` | Sequence immediate safety and reporting duties | None | Scenario decisions, duties and current reporting requirements |
| Responsibility / `loads-and-towing` | Identify load/towing risks and applicable restrictions | None | Configuration, visibility, securing and reviewed limits |

Existing source references, sections/pages and editorial corrections are in [roadRules.ts](../data/roadRules.ts) and [ROAD_RULES_CONTENT](ROAD_RULES_CONTENT.md). Recheck relevant current primary sources and obtain reviewer evidence when authoring; this matrix does not recertify historical manual text. Propose one focused recognition item and one applied scenario per objective as an initial authoring pattern, not a permanent bank quota or approval to publish 36 generated questions.

| Controls scope | Existing assessed coverage | Proposed content and review needs |
| --- | --- | --- |
| Shared observation/communication | `q007` mirrors and `q008` indicators only | Clear observation, communication and controls-identification objectives; distinguish a rules decision from physical control operation |
| Motorcycle / Code 1 | Shared pool; seven separate reading modules are not a controls assessment | Reviewed rider-control layout, throttle/clutch/brake/gear/visibility concepts and configuration variants; labelled diagrams and class-specific answer review |
| Light / Code 2 | Two shared introductory notes | Reviewed pedals/steering/transmission/parking-brake/instrument concepts; manual/automatic variants and meaningful examples |
| Heavy / Code 3 | Two shared introductory notes | Reviewed heavy-vehicle controls, braking/warning systems and configuration-specific operations; do not imply every heavy vehicle has identical equipment or licence code |

Sign expansion retains all 956 illustrations and the [coverage-gap register](SIGN_LIBRARY_CONTENT.md). Prioritise verified mappings between objectives, sign meaning/action and original scenario questions; distinguish related signs from required exam diagrams. Maintain withdrawn S13/S14/S15 and unresolved GFSD2 exclusions. Current amendments, variants, source rights and instructor review remain open; illustration count is not curriculum or examination coverage.

Proposed sequence: (1) review source currency/rights and objective taxonomy; (2) first chapter, junction safety, speed/space gaps and limited original reviewed pilots; (3) complete remaining lesson objectives with applicability/diagram review; (4) shared then motorcycle/light/heavy controls; (5) wider sign gaps and balanced set composition. Each small batch needs independent answer/explanation and distractor review before eligibility. No bulk content or new question IDs were published here.

Every authored candidate must record stable ID/version, objective/lesson link, category, vehicle/configuration applicability, prompt/options, answer/explanation, source edition/page/date, diagram provenance, editorial/answer-review status, reviewer evidence, rights/attribution and explicit publication eligibility. Preserve original question IDs and snapshots when revising content. The proposed typed contracts live in EXAM_ENGINE rather than a second question schema here.

## Guided Quick Play: continuous road learning

**Accepted and implemented locally, 16 December 2026 (ADR-020):** Quick Play is a developer-curated continuous-learning and refresher journey for learners and existing drivers. Learn remains the open reference curriculum with recommended Signs → Rules → Controls order; Quick Play may deliberately mix areas without finishing every sign first. Test remains the separate examination assignment.

### Current fixed catalogue and coverage matrix

All five existing level IDs, version `1`, objectives and ordered question sets are preserved. Difficulty is editorially **introductory**, not calibrated by number of questions. Counts describe session size. The metadata identifies stage, recognition/reinforcement intent, prerequisites, availability, reward policy, inherited publication status and optional insight references.

| Order / ID | Theme and objective | Ordered question IDs | Count | Signs / rules / controls | Introduced / reinforced concepts |
| --- | --- | --- | --- | --- | --- |
| 1 / `qp-v1-signs-1` | Getting familiar: recognise stop-sign action | `q006` | 1 | 1 / 0 / 0 | Introduces stop instruction |
| 2 / `qp-v1-signs-2` | Recognise sign messages: regulatory versus warning | `q004`, `q005` | 2 | 2 / 0 / 0 | Introduces no-entry and warning shape |
| 3 / `qp-v1-signs-3` | Review sign foundations: retrieval practice | `q004`, `q005`, `q006` | 3 | 3 / 0 / 0 | Deliberate reinforcement of levels 1–2; no new concepts |
| 4 / `qp-v1-rules-4` | Connect signs and rules: stop/signal, urban speed, following distance | `q006`, `q001`, `q002`, `q003` | 4 | 1 / 3 / 0 | Introduces three rules items; reinforces stop action |
| 5 / `qp-v1-controls-5` | Connect rules and controls: observation and signalling | `q001`, `q002`, `q003`, `q007`, `q008` | 5 | 0 / 3 / 2 | Introduces mirror/indicator awareness; reinforces three rules |

These are 15 question appearances but only eight unique questions (3 signs / 3 rules / 2 controls). All eight have existing explanations; those explanations have not received new authoritative/instructor/rights approval in this assignment. The full application bank remains 92 questions (87 signs / 3 rules / 2 controls), including 84 illustrated sign questions. Levels 3–5 intentionally repeat items; this is reinforcement, not increased difficulty or newly reviewed content.

Applicability is a shared browsing foundation, not an assertion that every numerical rule applies to every class. In particular, `q003` explicitly concerns light motor vehicles and motorcycles in normal conditions; it does not establish heavy-vehicle following guidance. General speed questions are not complete class-specific limits; mirror/indicator questions are awareness, not physical-control identification. All vehicle preferences and topic exploration remain open.

### Gaps and expansion plan

| Proposed stage / theme | Required original reviewed content before availability | Current status |
| --- | --- | --- |
| Foundation / Everyday driving | Early mixed sign, rule and controls items with fewer identical repeats; observation/communication variants | Plan only; no new IDs/questions published |
| Understanding / Road awareness | Markings/signals, priority, pedestrian awareness, less familiar signs, instruments and explanation depth | Incomplete; author against the 18-lesson matrix above |
| Application / Think before you act | Junction/hazard/weather scenarios combining signs, rules and vehicle knowledge; plausible reviewed distractors | No curated application stage available |
| Advanced knowledge / Know your vehicle | Reviewed motorcycle/light/heavy controls, configuration variants, class restrictions and complex interpretation | Source/applicability/instructor review required |
| Continuous discovery / Refresh and update | Reviewed misconceptions, seasonal safety, new scenarios and verified current regulatory updates | Framework only; no published insight/update |

Learning stages are extensible; there is no permanent level-count maximum. Do not fill gaps with longer random samples, provisional HMV answers or artificially labelled hard content. New question IDs/changes need answer, explanation, distractor, source, rights and class-applicability review. Existing rules lessons and seven motorcycle modules support original authoring but do not automatically approve new assessment content.

### Publication, versioning and insights

[quickPlayContent.ts](../data/quickPlayContent.ts) pins the exact eight inherited question snapshots used by the foundation; their status is `legacy-published-not-revalidated`, not fresh review approval. New or edited content needs matching review signatures, approved answers, reviewed provenance, confirmed reuse and explicit eligibility before curated selection. Originals in data/101 and Demo-Mock remain unchanged. Broader bank eligibility work remains separate.

[learningContent.ts](../types/learningContent.ts) defines source/reviewer/reuse evidence and versioned insight metadata. [The selector](../utils/learningContent.ts) withholds draft, unreviewed, future-effective, inapplicable and superseded insight content. Regulatory updates additionally require ZA jurisdiction, publication/effective dates and review evidence. Placement is currently after a fully completed level, avoiding disclosure of later answers in the current set; future placements need explicit instructional review. The production insight catalogue is empty: no fabricated insight, news claim or insight reward appears.

Keep stable level IDs and immutable version-1 definitions. New attempts save their title, objective, version and ordered IDs alongside full question/answer snapshots. Preserve old random `qp-v1-review-*` IDs, awards and attempts separately; they do not count as current foundation achievements. New content must not re-award an already completed ID. Material revisions require a reviewed version/identity plan preserving old attempts; historical snapshots are not rescored. Current compatibility and tracking contracts live in [ARCHITECTURE](ARCHITECTURE.md).

New guided attempts are untimed; first full submission unlocks the next irrespective of score. Replays preserve access, best/stars and original mistakes without XP/daily credit. Topic practice remains available from Learn. Daily and reward details have one authority: [GAMIFICATION](GAMIFICATION.md). Full practical Drivers learning and actual Test modes remain separate; Quick Play's refresher audience does not turn Driver Preview into completed training.
