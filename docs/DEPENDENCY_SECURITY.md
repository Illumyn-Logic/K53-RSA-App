# Dependency security review

Checked on 19 November 2026 against the Expo SDK 58 lockfile.

Local tooling note, **17 December 2026**: the examination demo adds no dependencies. Export is blocked by the installed unreadable Expo CLI file recorded in HANDOVER; the SDK 58 route-generation module is also absent. The ignored route declaration cache was synchronized to actual examination routes for local type checking, with official CLI regeneration still pending dependency repair. These are local installation findings, not new advisory results or upstream defect claims. M2 repair, compatibility/Doctor/audit reassessment and signed-device checks remain open; no package, lockfile or validation gate was changed.

Workflow status reviewed **16 December 2026**, against `v1/dev` HEAD `8980ac8`: the advisory/Doctor results below remain a **19 November** snapshot. No new dependency audit, Doctor check, installation or security clearance is claimed. Recorded 13 December remote CI fails compatibility before its later gates; 15 December local test/web-export success does not establish compatibility or current security. Local full validation also stops at two existing generated-hook lint warnings. M2 / Issue #2 remains deferred; see ENG-001 and EAS/intake exclusion gap ENG-002 in [ROADMAP](ROADMAP.md). Dependency manifests, lockfile and build protections are unchanged by this clarification. The owner-transferred `data/Demo-Mock/` package is tracked and structurally inspected; preserve it in place. Privacy/reuse, learner-publication eligibility and build-upload scope require separate review under the [manual resource workflow](PROJECT_CONTEXT.md#manual-resource-workflow).

The npm registry's bulk advisory service returned **0 critical, 0 high and 4 moderate package/version advisory matches**. These represent two advisories affecting four installed package versions. The full `npm audit --audit-level=high` command passed (exit 0), reporting 27 moderate findings when inherited dependency chains are included. These are different counting methods, not conflicting results.

Compatible fixes were applied to `shell-quote`, `source-map-js`, `postcss`, `node-forge`, `@xmldom/xmldom`, `brace-expansion`, `browserslist`, `compression` and `baseline-browser-mapping`. Supported Expo SDK upgrades cleared the earlier URI-decoding and image-parser advisory matches. Zod was updated to 4.6.7 within the lint plugin's declared `^3.25.0 || ^4.0.0` range, resolving the remaining high finding without a framework override.

## Findings recorded on 19 November; reassessment required

Read-only CI review on 16 December: [run 49504591710](https://github.com/Illumyn-Logic/K53-RSA-App/actions/runs/49504591710), for the shared `8980ac8` checkpoint, passed application validation but failed Expo compatibility; Doctor, audit and exports were skipped. This refreshes the engineering gate evidence, not the advisory or Doctor snapshot below. No dependencies or validation gates changed.

| Package | Installed version | Severity | Advisory |
| --- | --- | --- | --- |
| glob | 10.5.0 and 13.0.7 | Moderate | [Cancellation bypass during filesystem traversal](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) |
| minimatch | 9.0.9 and 10.2.6 | Moderate | [Glob pattern amplification](https://github.com/advisories/GHSA-g3hv-75wg-m249) |

At that review, these upstream build/tooling dependencies were retained by the supported Expo, Jest and ESLint ranges, and fixes required newer major versions outside those ranges. Recheck current advisories and supported fixes before a dependency change. Broad overrides and `npm audit fix --force` have not been applied; the earlier suggested forced Jest downgrade would replace the tested Jest 30 setup and needs a separate compatibility review. None of these findings is declared resolved by the documentation update.

### Exposure assessment

The dependency paths place these packages in filesystem/build, fingerprinting, test and lint tooling. Application screens and state utilities do not accept arbitrary glob patterns, upload files or call these packages. This is an assessment of the current code and dependency graph, not proof that every possible execution path is unreachable.

Keep build inputs and dependency changes under review. Malicious repository/build inputs can still consume tooling resources. CI has a 20-minute job timeout and read-only repository permissions. Track the upstream fixes, reassess if file uploads or user-controlled patterns are introduced, and repeat the audit before release. Moderate findings remain open maintenance work.

## Hermes runtime

The project was upgraded through SDK 57 to SDK 58 / React Native 0.88.1. Expo documents the original fix in [SDK 57 with React Native 0.86.2 or later](https://expo.dev/changelog/sdk-57#known-regressions). The 19 November Doctor snapshot did not report the SDK 56 Hermes memory regression. No experimental engine workaround or Doctor exclusion is configured. Physical-device memory and lifecycle testing remains part of signed-build validation.

On 19 November, Doctor passed 19 of 20 checks. The only failed check could not establish a TLS connection to the Expo API to fetch the config schema. Repeat that online check before release; it was not disabled to obtain a green report. This historical connection failure is distinct from the seven compatibility expectations reported by CI on 13 December.

## Recheck

After approval for network-dependent checks and M2 repairs, run `npm run audit:dependencies` and `npm run doctor` with registry and Expo API access. CI is configured for the same high/critical audit gate; verify that the compatibility fix allows it to run. After a dependency/runtime change, run the existing validation and export pipeline, followed by signed-device checks at the appropriate release stage. Passing the audit threshold does not mean moderate findings are resolved. Record exact commands, dates and actual outcomes in this review and [HANDOVER](HANDOVER.md).
