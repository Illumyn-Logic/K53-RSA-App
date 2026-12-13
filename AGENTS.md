# K53 RSA App: agent instructions

## Start each significant session

1. Read [project context](docs/PROJECT_CONTEXT.md), [roadmap](docs/ROADMAP.md) and the latest [handover](docs/HANDOVER.md).
2. Inspect the active branch, working tree and relevant source files. Compare them with the recorded checkpoint; current code and Git state establish what is implemented.
3. Confirm the owner's approved task. Distinguish implemented behavior, accepted product direction, proposed implementation and unverified content.
4. Preserve existing work. Coordinate edits through repository documentation and GitHub; separate ChatGPT and Codex conversations do not synchronise automatically.

## Framework and architecture

- Extend this Expo / React Native / TypeScript application; reuse Expo Router, Zustand, persistence utilities, assessment components and the existing design system.
- The installed baseline is **Expo SDK 58** (`expo ~58.0.26`), React Native 0.88.1 and React 19.3.0. Before framework-specific code changes, read the matching versioned documentation at https://docs.expo.dev/versions/v58.0.0/ and inspect `package.json` and installed versions. Recheck this instruction after an approved SDK change.
- The earlier SDK 56 reference is historical. Dependency compatibility currently needs the separate Milestone 2 review; do not install or upgrade packages merely to change documentation.
- Remain offline-first. No external API or backend is approved at this stage. New dependencies and services require a demonstrated need and owner approval.
- Use one reusable assessment engine for future demo, practice and mock modes, supporting multiple independently identified mock tests/exam sets. The initial catalogue may contain two sets; one or two is not a fixed limit. These are accepted directions, not implemented functionality; see [exam engine](docs/EXAM_ENGINE.md).

## Branch and approval rules

- Develop on `v1/dev`; `main` is the reviewed integration baseline.
- Obtain owner approval before switching or creating branches, fetching/aligning branches, merging, rebasing, resetting, stashing, deleting work, committing or pushing. Act within any explicit approval already supplied for the current task.
- Never discard unrelated changes or force-push without explicit authorisation. Stop and report when an approved fast-forward cannot be performed safely.
- Complete reviewable changes and report validation before requesting commit/push approval. Milestone 1 authorises documentation changes and its specified fast-forward only; it does not authorise a commit or push.

## Content and saved-data integrity

- Preserve stable question IDs, saved attempts, result snapshots, storage migrations and the light-vehicle-first journey. Existing `code8`/`code10` storage IDs must not be silently renamed or confused with learner licence Codes 2/3.
- Keep `data/roadSigns.json` as the maintained application sign catalogue, with `data/signReview.json` and the generated asset map. Preserve original `data/101` metadata/artwork and its review flags; do not import a competing catalogue.
- Preserve recorded sign exclusions and legacy signal-question behavior unless authoritative evidence supports an approved change.
- New question content requires explicit publication eligibility, answer-review and provenance metadata. Provisional answers, inferred categories and candidate sign matches must not silently enter the published bank.
- Confirm reuse permission before committing or distributing third-party questions or images. Verify legal and examination requirements against current authoritative South African sources; the 80% practice target is not an official exam pass rule.
- Demo attempts must not affect XP, mastery or examination history. Mock statistics must remain distinguishable from practice. Entering either mode must preserve unfinished practice. Implementation details require architecture review.

## Validation, privacy and handover

- Preserve the validation gates in `package.json` and `.github/workflows/ci.yml`. Run checks appropriate to the change; record exact commands, actual results, skipped checks and dates. Documentation-only changes need scope, link, consistency and whitespace review rather than repeated application builds.
- Obtain approval before dependency installation, network-dependent shell commands or paid services. Read-only connected-source inspection may be used for the approved task.
- Do not claim a check passed unless it did. JavaScript exports do not establish signed-build or device readiness.
- The repository is public at the current checkpoint. Keep shared context suitable for public visibility: no credentials, signing secrets, private learner data, confidential transcripts, private resource links or uncleared third-party examination material.
- Preserve `.gitignore` and `.easignore` protections. Their known exclusion mismatch is tracked as ENG-002; no cloud upload is authorised by this milestone.
- Update affected documentation and `docs/HANDOVER.md` after significant work with the branch/baseline, changes, decisions, validation, open issues, approval boundaries and recommended next task. Only committed and pushed work is available to the collaborator reviewing GitHub.
