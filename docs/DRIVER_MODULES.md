# Drivers pathway and module framework

**Purpose:** authoritative practical-learning direction and preview boundary. **Reviewed:** 16 December 2026. **Baseline:** `v1/dev` HEAD `8980ac8` plus pending refinements. **Status:** existing preview preserved and regression-tested; real practical training, assessments and reports are future functionality. Related: [PRD](prd.md), ADR-010/015 in [decisions](DECISIONS.md), [learning framework](LEARNING_FRAMEWORK.md).

## Implemented preview versus future journey

Home labels full practical driver learning Coming soon and offers **Explore Driver Preview**, opening [app/drivers-preview.tsx](../app/drivers-preview.tsx). The 16 December refinement removes a redundant disabled Home button while preserving that unavailable full-product status. Users must choose motorcycle, light motor vehicle or heavy motor vehicle before previews appear. The selection is local component state, does not overwrite the primary preference and resets on remount.

The page provides descriptive placeholders and an illustrative sample report only. It has no practical module-completion state, scored observations, instructor identity, certification, readiness result or rewards. It never calls progress/assessment store actions and preserves saved Quick Play. Existing [motorcycle reading modules](../app/motorcycle.tsx) remain authored learning content with their separate historical reading rewards; they are not this isolated preview.

The accepted future conceptual journey is:

**Home → Drivers → Vehicle Class → Module Catalogue → Module Guidance → Future Assessment → Report.**

Only Home → separate preview → class → inline placeholders/sample report exists now. Catalogue, guidance, assessment and report route names/data contracts are not implemented or approved merely by this diagram.

## Class applicability

| Area | Motorcycle preview | Light preview | Heavy preview | Future review requirement |
| --- | --- | --- | --- | --- |
| Pre-trip | Walk-around and rider-controls concept | Exterior/interior concept | Exterior/interior concept | Verified class/configuration-specific procedure |
| Alley docking | Omitted | Placeholder shown | Placeholder shown | Confirm applicable configurations and manoeuvre requirements |
| Parallel parking | Omitted | Placeholder shown | Omitted | Confirm class-specific applicability; no universal procedure inferred |
| Road test preparation | General concept | General concept | General concept | Verified objectives, criteria and safety guidance |
| Tips / illustrative report | General placeholder | General placeholder | General placeholder | Tips need review; outcomes require actual evidence |

This matrix documents **what the preview displays**, not an official K53 syllabus or verified examination applicability. Motorcycle, light and heavy are high-level classes; heavy configurations and driving codes must not be collapsed into Code 10/C1.

## Proposed module catalogue

Pre-trip inspection, vehicle familiarisation, starting/stopping, vehicle positioning, reversing, alley docking, parallel parking, road-test preparation, vehicle-specific manoeuvres, defensive/refresher knowledge and additional reviewed modules form a proposed content framework. Turning and hill-start concepts are also mentioned in the preview's future list.

Class applicability is **undetermined until verified** for unimplemented material. Do not render all manoeuvres for every class, infer a complete procedure from an icon, or convert historical manual wording into current official instruction without review. Module naming is not proof of a qualified practical-training programme.

## Proposed module contract, not a runtime schema

Each future module should define a stable module identity/version, vehicle/configuration eligibility, title/description, objectives, required knowledge, reviewed instructions, illustrations, tips, common mistakes, safety considerations, source references, completion criteria and editorial/publication status. Rights, authoritative verification and instructor-review evidence must be traceable.

These fields are a proposal for later architecture review. `types/models.ts` and the preview do not implement this contract, and no new module IDs or completion claims are assigned here. Preserve existing motorcycle module IDs and learner state when designing future integration.

## Reports and outcomes

The current **Sample report — illustrative only** contains placeholder module completion, example areas, improvement discussion, absent instructor feedback and a recommended instructor conversation. It records no actual assessment and grants no badge, XP or readiness result.

A proposed real report should eventually include vehicle class/configuration, modules assessed, assessment date, observations, strengths, areas for improvement, instructor feedback, recommendations and follow-up activities. Evidence source and assessor responsibilities, privacy/retention and correction/versioning rules require design review. Do not manufacture actual outcomes or assessor comments from reading/quiz completion.

## Release requirements and open questions

Before publishing practical instructions, manoeuvre diagrams or assessment criteria, verify current authoritative South African sources, establish reuse rights and obtain appropriate instructor review. Define safe instructional boundaries and vehicle-specific exceptions. No official procedure is asserted by the present placeholders.

Driver Preview isolation was checked in unit/browser review on 15 December, including class-specific display and unchanged persisted state. Physical-device/accessibility review remains pending. This is distinct from **examination demonstration**, the implemented learner assessment demonstration governed by [EXAM_ENGINE](EXAM_ENGINE.md), and from M5 mock tests.

Open decisions: verified class/configuration applicability; learning objectives and safety review; evidence/completion criteria; instructor workflow, report ownership and privacy; integration with educational rewards; migration/versioning; and release scope. No backend, accounts, real practical assessment or new reward policy is authorised by this documentation assignment. Status belongs in [ROADMAP](ROADMAP.md).
