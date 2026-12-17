# Sign library integration

Editorial review: 29 November 2026. This records the local integration and its sources, not instructor certification or artwork licence clearance.

## Complete archive review

`data/101/signs.json` is the canonical supplied index. Its archive copy, `data/101/K53-101/signs.json`, matches it exactly. There are 963 unique records and referenced PNGs, approximately 4.82 MB in total. The source index flags every entry for review and omits 172 names. Those original files and flags remain unchanged.

All 963 records now have an explicit disposition in `data/signReview.json`:

- **956 published illustrations**, expanded from the original 64-card selection. Coverage includes regulatory controls, commands, prohibitions, reservations, supplementary plates and de-restrictions; warning signs; information; markings; guidance and tourism; signals and hand controls; temporary controls; and combined signs.
- **Three excluded historical signal faces: S13, S14 and S15.** Government Gazette 25484 specifies that these faces were not to be displayed after 31 December 2010. They are not taught as current controls. [Official Gazette, page 43](https://www.gov.za/sites/default/files/gcis_document/201409/254840.pdf).
- **Four withheld regional tourism emblems: GFSD2-1 to GFSD2-4.** The supplied captions are missing. The individual regional identities were not established from a primary source; the images are not published under guessed names.

Review used all four supplied contact sheets, individual crops for details and apparent conflicts, the supplied chart legend, and the local Department of Transport learner signs manual in `docs/Downloads/Manuals/2_Manual_on_Road_Traffic_Signs_v100_Jun_2012.md`. Patterned groups such as vehicle-only signs, prohibitions, reservations and temporary equivalents use the verified shared instruction, with the correct depicted vehicle class and conditions. Facility symbols explain the indicated destination or service, and how to read it with an arrow and distance; they do not imply access or priority.

This covers the supplied archive; it is not a claim that the 2000 chart represents every current South African sign or amendment. Place names, tariff figures and numeric examples are illustrations rather than current route or price information.

## Corrections found during the wider review

- **S2, S3 and S4 are directional signal faces**, respectively right, left and straight ahead. They are not separate red, amber and green phases. Cards now explain the available aspects and the direction permitted on green. S2/S3 practice questions have new direction-specific IDs and wording. [Transport signal-face reference](https://www.transport.gov.za/wp-content/uploads/2023/02/V1C6.pdf).
- **Earlier saved `sign-S2` and `sign-S3` questions** retain their original wording, answers and scores. Practice and result review render an accurate red-only or amber-only diagram using native views, rather than attaching the wrong arrow-face PNG. Those legacy questions are not offered in new practice.
- **RM14:** the local learner manual calls this a bicycle lane, whereas the supplied artwork is a crossed motorcycle. The published card uses the no-motorcycles meaning, supported by SADC-RTSM Volume 4 §12.4.2, Figure 12.29, and links directly to that reference. [Official road-marking drawing](https://www.transport.gov.za/wp-content/uploads/2023/02/V4C12.pdf).
- Missing or truncated names were supplied from the chart legend and visible artwork. Examples include the Namibia national-park emblem, direction-board types, temporary information plates and hand signals. Extracted fragments such as `+IN11.3` were not used as learner-facing names.
- Supplementary plates distinguish **distance ahead** from **distance over which a restriction applies**, and time/vehicle plates are always described as qualifying the primary sign. Temporary signs preserve the primary instruction with the appropriate temporary context.

## Maintained content and provenance

Read-only comparison on **17 December 2026** confirmed all **34 PNGs** in `data/Demo-Mock/images` have the same relative paths and SHA-256 bytes as their counterparts among the **963 PNGs** in `data/101/K53-101/images`; no differing or missing counterparts were found. `node scripts/review-exam-package.cjs` reports this comparison. Preserve both deliberately supplied source locations and their provenance. These copies are candidate sign references, distinct from the 39 original question illustrations in `data/Demo-Mock/mock-images`. Examination rendering retains the original question illustrations; supplemental sign links resolve through the maintained catalogue. Hash equality does not establish answer accuracy, interpretation or reuse rights. No files were removed, moved or replaced.

- `data/roadSigns.json`: the maintained, authored catalogue of names, sections, visual descriptions, meanings, actions, source references and related lesson IDs. Initial common signs appear first, followed by the extended chart collection.
- `data/signReview.json`: published IDs, withheld entries with reasons, review date and references. It accounts for every canonical source ID exactly once.
- `data/signQuestions.json`: **84 illustrated questions**, including 64 added in the expansion. Together with the earlier eight text questions, the bank contains **92 questions: 87 signs, three road rules and two controls**. These are learning questions, not a certified official exam simulation.
- `assets/road-signs/`: 956 original PNG crops copied without modifying colours, shapes, backgrounds or aspect ratios. The artwork totals 5,011,582 bytes (4.78 MiB), bundled with native apps.
- `data/signAssets.generated.ts`: literal Metro `require()` calls and source image paths, chart sheets, dimensions and SHA-256 hashes. No remote image fetches are used.
- `scripts/sync-sign-assets.cjs`: copies published IDs and checks canonical/archive agreement, safe IDs and paths, PNG dimensions, official reference URLs, required teaching fields and complete review-ledger coverage. `npm run check:signs` also verifies every bundled byte and the generated map. It runs within `npm run validate`.

To add or revise content, edit the catalogue and ledger together, author or revise any corresponding questions, run `npm run sync:signs`, and run validation. Do not clear the original archive's review flags to imply external approval. Withheld entries require resolving the recorded reason before publication.

The raw archive is excluded from EAS uploads. The authored app metadata and selected image copies remain included. No database, CDN, API, account or external upload was created.

## Learning and practice behaviour

`/study/road_signs` presents a virtualized responsive grid with eight family filters, subgroup filters and search by code, name, group or meaning. Regulatory subgroups distinguish commands, prohibitions, reservations, plates and cancellations. Guidance subgroups distinguish locations, destinations, tourism, exits and lane diagrams. The horizontal group selector can be swiped on small screens.

Detail routes retain original stable IDs, including parentheses, plus signs and duplicate-code suffixes. Unknown or excluded IDs recover to the library. Source-specific references are linked on the relevant cards. Reading a card does not award XP or invent mastery.

Related signs remain linked to the speed, traffic-light, circle, pedestrian and stopping lessons. Practice opens the existing signs category without discarding an unfinished set. The chosen illustration and answer survive save/resume and appear in result review. Questions store a stable `signId`, not a Metro asset number or external URL. Quiz image labels describe the illustration; checked and locked answer state is exposed on web and native.

## Source and release limits

The detailed local sources are the user-supplied official learner manual, chart artwork and chart legend. Online Transport and Gazette search results resolved the signal-face, historical-face and RM14 conflicts above; automated full-PDF retrieval remained restricted or timed out. This review does not assert a new comparison with every subsequent regulatory amendment.

- [NaTIS learner signs manual](https://www.natis.gov.za/index.php/downloads/learner-driver-manual?download=6%3Amanual-on-road-traffic-signs-draft1).
- [Department of Transport signal reference](https://www.transport.gov.za/wp-content/uploads/2023/02/V1C6.pdf).
- [Department of Transport road-marking drawings](https://www.transport.gov.za/wp-content/uploads/2023/02/V4C12.pdf).
- [Official signal-face withdrawal notice](https://www.gov.za/sites/default/files/gcis_document/201409/254840.pdf).

Original artwork is credited to the National Department of Transport, Road Traffic Signs chart, 2000, sheets 1–4; sheet 5 supplies the legend. Before public/commercial release, confirm reuse rights and have a qualified South African K53 instructor review the crops, interpretations, question answers and distractors against current requirements. Signed Android/iOS device testing remains a separate release gate. No source artwork was generated or edited by an image model.

## Coverage-gap register

Register established 13 December 2026 for shared context. The editorial review date above remains 29 November; this register does not recertify interpretations or change catalogue entries, original artwork, source flags or exclusions. The owner accepted comprehensive current South African sign coverage as a product objective, while preserving `data/roadSigns.json` as the maintained application catalogue.

| Gap | Current evidence / status | Resolution required |
| --- | --- | --- |
| Current standards/amendments versus the 2000 chart | Open; the 956 illustrations cover the supplied archive, not a verified inventory of every current sign or variant | Compare current authoritative manuals/regulations, recording source edition/date, affected IDs, missing variants and reviewer decisions before additions |
| Regional emblem identities GFSD2-1 through GFSD2-4 | Withheld; authoritative identities remain unresolved | Obtain exact primary-source captions and review approval; retain withholding until resolved |
| Withdrawn S13/S14/S15 | Excluded by recorded withdrawal evidence; not missing content to republish | Preserve exclusions and their provenance; reconsider only on authoritative evidence and approved review |
| Question/category coverage | Open; the current 87 sign questions do not assess every catalogue entry or establish Code 1/2/3 eligibility | Expand verified, original questions and reviewed mappings without equating illustration count with examination coverage |
| Instructor/rights evidence | Open release gate; editorial integration is not instructor certification or artwork reuse clearance | Record qualified review, current-source checks and reuse evidence before release/publication decisions |
| Candidate references in recovered HMV package | Media supplied and structurally inspected on 16 December; 39 question-image and 34 candidate paths present, visual equivalence still unverified | Compare original question illustrations visually; keep related signs distinct from required exam diagrams. Catalogue/artwork/editorial dispositions unchanged; detailed package review in EXAM_ENGINE |

For each subsequently identified gap, record the source/date, affected existing or proposed IDs, discrepancy, review/rights status, decision and next action here. Do not create a second sign catalogue or fill gaps with guessed meanings/generated regulatory artwork. Broader task status is CONTENT-004 in [ROADMAP](ROADMAP.md); proposed examination integration is in [EXAM_ENGINE](EXAM_ENGINE.md).
