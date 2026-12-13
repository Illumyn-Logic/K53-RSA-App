# Development decisions

Updated: 13 December 2026. These accepted product directions come from the owner's audit approval. They constrain later design; they do not mark demo/mock implementation complete. [ROADMAP](ROADMAP.md) records task authorisation and [EXAM_ENGINE](EXAM_ENGINE.md) records the proposed technical contract.

## ADR-001: extend the existing offline application

**Status:** Accepted product direction.

**Context:** Study, practice, local progress and asset provenance already work within Expo / React Native / TypeScript, Expo Router and Zustand.

**Decision:** Extend that architecture, remain offline-first and reuse existing components, store and persistence utilities. No external API/backend is approved at this stage.

**Alternatives:** A replacement scaffold, separate application or backend-led content migration.

**Rationale and consequences:** Preserve functioning code and local behavior, reduce migration scope and keep static learning usable offline. Any later infrastructure or new dependency needs a demonstrated requirement and owner approval.

## ADR-002: one assessment engine with explicit mode policies

**Status:** Accepted product direction; implementation pending architecture review.

**Decision:** Develop demonstration, practice and mock modes through one reusable engine, with support for multiple independently identified mock tests/exam sets. The owner clarified that the initial catalogue may contain two sets and must be able to grow; there is no fixed one- or two-set limit. Preserve immediate feedback and locking in practice. Demonstration attempts must not affect XP, mastery or examination history. Mock statistics must remain distinguishable from practice statistics.

**Alternatives:** Three independent engines, or applying practice feedback/scoring indiscriminately to every attempt.

**Rationale and consequences:** Shared navigation, timing and persistence should support consistent behavior while mode policies control disclosure, editing, scoring and rewards. Multiple exam definitions can use the same engine; each requires stable identity, version, reviewed content and configuration. Attempts and results must retain the selected set/version so another set cannot change their meaning. The exact registry, selection UI and schema remain subject to architecture review. Current practice code contains assumptions that must be reviewed across UI, store and normalization; a UI flag alone is insufficient.

## ADR-003: preserve saved work and historical meaning

**Status:** Accepted product direction.

**Decision:** Preserve backward compatibility with existing attempts/results and preserve unfinished practice when entering demo or mock mode. Retain existing stable IDs, question/answer snapshots, legacy signal behavior and persisted vehicle identifiers.

**Alternatives:** Replacing the active slot on every mode change, clearing storage, or rescoring history against revised content.

**Rationale and consequences:** A learner's saved work must remain interpretable. Mode-specific active slots, migration shape, duration validation and history retention need a reviewed design. The existing storage version 1 and exact 30-minute validation cannot simply be reused for a differently configured examination.

## ADR-004: explicit review and publication eligibility for new questions

**Status:** Accepted product direction; data contract pending review.

**Decision:** New question content must carry explicit publication eligibility and review metadata, stable source identity and provenance. Provisional answers, inferred categories and candidate image/sign matches must remain excluded from production selection until approved. Reuse permissions must be established before third-party material is committed or distributed.

**Alternatives:** Automatically appending supplied JSON to the published bank, or treating structurally valid data as verified content.

**Rationale and consequences:** Extraction is distinct from answer verification, regulatory review and licensing. The reported demo/HMV package remains provisional. Existing published content must retain its actual review state; migration must not invent instructor certification or rights approval.

## ADR-005: maintain one application sign catalogue

**Status:** Accepted; current implementation already follows this structure.

**Decision:** Keep `data/roadSigns.json` as the maintained application catalogue, with `data/signReview.json`, generated asset resolution and original `data/101` provenance. Preserve recorded exclusions and original archive metadata/artwork.

**Alternatives:** Reimporting the original package as a second catalogue, guessed sign identities, or replacing verified artwork with approximations.

**Rationale and consequences:** Keep stable IDs and review history. New examination sign references must be checked against this catalogue; candidate related signs cannot substitute for a question's actual illustration. Current coverage gaps belong in [SIGN_LIBRARY_CONTENT](SIGN_LIBRARY_CONTENT.md).

## ADR-006: category coverage and truthful examination claims

**Status:** Accepted product direction and release constraint.

**Decision:** Preserve the light-vehicle-first experience and expand preparation across learner Codes 1/2/3, signs, rules, controls and category-specific requirements. Keep the 80% practice target separate from official examination scoring.

**Alternatives:** Advertising the current shared bank as category-specific exam coverage, or applying provisional mock numbers as universal official requirements.

**Rationale and consequences:** The present 87:3:2 question distribution is materially unbalanced. Examination duration, section composition and thresholds require authoritative verification. An uncertain configuration needs an approved practice-simulation label. Stored driving-code-style identifiers are compatibility details, not a reason to rename learner licence codes.

## Open implementation choices

These are proposals/questions, not accepted technical designs:

- How active attempts coexist by mode while preserving unfinished practice and its deadline.
- The schema and migration version for dataset/configuration/illustration snapshots and mode-specific results.
- How separate mock statistics and retention interact with existing practice recommendations; whether any mock rewards are appropriate.
- The exact editorial states, required evidence and person responsible for publication approval.
- Verified examination configurations, multi-set selection/identity/versioning, and the mapping from the supplied JSON to approved app contracts; the remaining package assets are awaited.

Milestone 1 approves shared documentation and its specified branch fast-forward only. Milestone 2 repairs, examination features, dependency changes, cloud operations, commits and pushes require their own owner approval.
