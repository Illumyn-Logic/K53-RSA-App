# Road-rules lesson sources and editorial notes

Reviewed: 22 November 2026. Published content: `data/roadRules.ts`.

The `/study/road_rules` guide replaces three answer-based notes with 18 original plain-language lessons in six chapters. Each lesson has a takeaway, explained rules, a common misunderstanding, a scenario with a revealable explanation, and links to official sources. Speed, following-distance and parking lessons also have number cards. Selected-vehicle notes add relevant context without presenting the shared practice bank as vehicle-specific.

## Material inspected

References under `docs/_/` are local study inputs retained outside the public repository.

- `docs/Downloads/Manuals/1_Rules_of_the_Road_v100_Jun_2012.md`: read the road-traffic-rules section, definitions, licence context and source notice. The corresponding PDF and `docs/_/Rules of the Road Manual.pdf` are 2012 Department of Transport editions, not current consolidated legislation. The latter PDF was text-extracted for comparison.
- `docs/Downloads/Manuals/2_Manual_on_Road_Traffic_Signs_v100_Jun_2012.md`: control signs, R2.1, R2.2, traffic signals and officer signals. This matters because the rules manual alone does not fully explain stop arrival order and mini-circle controls.
- `docs/Downloads/General/lmv-eng1.md` and `lmv-eng2.md`: practical-test context, following-distance module, observation and junction procedures. Practical-test scoring procedures are not learner-test road rules and were not presented as such.
- `docs/_/iDriving-School-K53_optimized.pdf`: extracted the 160-page guide and reviewed its rules section (PDF pages 91–102) and contents. Several text layers omit phrases or table labels; its text is corroborating material, not the authority. Its blanket claim about pedestrian-collision prosecution was not reproduced.
- `docs/_/SNA/1234566.md` and its 23-page PDF: reviewed recurring themes including safe entry, passing left, signals, warning triangles, parking, emergency stops, vehicle condition and alcohol. Repetition, ambiguous questions, corrupted combinations and apparent answer formatting were not treated as an answer key. For example, the heavy learner-licence question has an apparently marked “all of the above” that conflicts with official supervision/freeway guidance. A sample supplied sign photograph was also inspected; sign recognition belongs in the signs course.
- `docs/_/SNA/comp1.pdf`, `comp2.pdf`, `comp3.pdf`: inspected their extractability. These are image scans (80, 80 and 52 pages), with effectively no usable text layer. The first file was renamed from `com1.pdf` to avoid a reserved Windows device name; its bytes are unchanged. They have **not** undergone a full page-by-page visual/OCR review. No questions, illustrations or answer keys from these scans were published.

Temporary PDF extraction tooling and extracted text live under ignored `.expo/`; they are not app dependencies or shipped content. Original documents were preserved. The app bundles the new authored lesson text, not copies of these PDFs or question-sheet images.

## Lesson mapping

Page references below are the manuals’ printed pages, not PDF viewer page numbers. Precise references also appear in the app.

| Chapter | Lessons | Primary manual sections |
| --- | --- | --- |
| Share the road | Entering/crossing; keeping left/lanes; signals/instructions | Rules §6.37–6.42, §6.49, §6.59–6.60; §6.15–6.16; Signs §8.1 |
| Manage speed and space | Speed; following distance; overtaking | Rules §6.27–6.29, §6.38, §6.45, §6.49, §6.53; later regulation 293 amendment |
| Junctions and people | Stops/lights; circles; pedestrians/animals | Signs §3.1 and §8; Rules §6.46, §6.53, §6.60 |
| Stopping and freeways | Stopping/parking; parking distances; freeways | Rules §6.45, §6.47–6.49, §6.56 |
| Be ready to drive | Lights/visibility; condition; restraints/helmets | Rules §6.1–6.23, §6.61, §5.1; later infant-restraint requirement |
| Take responsibility | Phones/impairment; breakdowns/collisions; loads/towing | Rules §6.24, §6.30–6.36, §6.52, §6.57–6.58, §6.62–6.65; Act §61 |

## Corrections and distinctions

1. **Infants:** the 2012 manual’s “3 years and older” restraint text predates the 2015 amendment. Children under 3 require an appropriate child restraint, with the stated exception for minibuses, midibuses and buses operating for reward. [Government explanation of regulation 213(6A)](https://www.gov.za/news/media-statements/free-state-police-roads-and-transport-child-restraint-regulations-14-may-2015).
2. **Goods-vehicle speed:** include the 100 km/h class limit for goods vehicles/qualifying combinations above 3 500 kg and up to 9 000 kg; do not imply every truck may use 120 km/h. [Government Gazette 40420, GN 1408, regulation 3](https://www.gov.za/sites/default/files/gcis_document/201611/40420gon1408.pdf). The 80 km/h classes remain explained alongside lower road/sign limits.
3. **Collision reporting:** distinguish injury/death (within 24 hours) from other reportable collisions (first working day), always as soon as reasonably practicable, unless already reported to an officer at the scene; account for incapacity caused by injuries. [SAPS guidance](https://www.saps.gov.za/_blocks/faq/faq303.htm), [Act 64 of 2008, amendment of section 61](https://www.gov.za/sites/default/files/gcis_document/201409/31907165.pdf). Avoid the old sheets’ blanket 24-hour formulation.
4. **Alcohol:** use offence thresholds with the correct blood/breath units and “or more”; never suggest a safe drinking allowance. [SAnews, 15 January 2026](https://www.sanews.gov.za/south-africa/government-plans-amend-legislation-driving-and-drinking-policy) reports the current thresholds. [Government statement, 8 October 2026](https://www.gov.za/news/speeches/deputy-minister-mkhuleko-hlengwa-sab-sharp-responsible-partnerships-event-08-oct-2026) still describes zero alcohol as a proposed amendment. Recheck this item before release and after any commencement notice.
5. **Following distance:** distinguish manual guidance (2 seconds light/motorcycle, 3 seconds heavy in normal conditions) from the broader legal duty to keep a reasonable safe gap. More time may be required. Do not teach a fixed number of car lengths as universally safe.
6. **Circles:** ordinary-circle right-hand priority and the specific R2.2 entrance-arrival rule are explained separately. Physical circle size alone does not establish priority. [Official NaTIS signs manual](https://www.natis.gov.za/index.php/downloads/learner-driver-manual/road-traffic-signs), §3.1.

NaTIS manual pages may reject automated downloads; the locally supplied copies were used for the detailed reading. Government amendment PDFs and guidance were checked online. This review is not a claim that every historical manual clause has been validated against all later amendments.

## Coverage and maintenance

This is a substantial foundations guide, not a complete reproduction of the legislation or all category-specific technical tables. Heavy-vehicle dimensions, mass/axle requirements, goods-passenger restrictions, full lighting/reflector specifications, special vehicle exceptions and detailed motorcycle load dimensions still require the full official manual and current regulations. The lessons point learners to that material instead of inventing blanket rules.

The road-rules question set remains three introductory questions. The overall bank now has 92 questions following the [sign-library integration](SIGN_LIBRARY_CONTENT.md). Course practice copy derives its count from the actual bank. Self-check reveals do not grant XP, create results or imply mastery. Study topic scores remain based on completed practice. Illustration, lesson and introductory controls-note counts are reported separately.

Before public release, obtain a qualified South African instructor’s content review, recheck amendments and commencement dates, and resolve rights for any additional scanned questions, illustrations or third-party manual content. Expand the practice bank with independently verified, original questions covering these lessons. Do not promote unreviewed source questions directly into the bank.
