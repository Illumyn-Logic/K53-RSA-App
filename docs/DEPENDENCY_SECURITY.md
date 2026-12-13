# Dependency security review

Checked on 19 November 2026 against the Expo SDK 58 lockfile.

The npm registry's bulk advisory service returned **0 critical, 0 high and 4 moderate package/version advisory matches**. These represent two advisories affecting four installed package versions. The full `npm audit --audit-level=high` command passed (exit 0), reporting 27 moderate findings when inherited dependency chains are included. These are different counting methods, not conflicting results.

Compatible fixes were applied to `shell-quote`, `source-map-js`, `postcss`, `node-forge`, `@xmldom/xmldom`, `brace-expansion`, `browserslist`, `compression` and `baseline-browser-mapping`. Supported Expo SDK upgrades cleared the earlier URI-decoding and image-parser advisory matches. Zod was updated to 4.6.7 within the lint plugin's declared `^3.25.0 || ^4.0.0` range, resolving the remaining high finding without a framework override.

## Findings still requiring resolution

| Package | Installed version | Severity | Advisory |
| --- | --- | --- | --- |
| glob | 10.5.0 and 13.0.7 | Moderate | [Cancellation bypass during filesystem traversal](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) |
| minimatch | 9.0.9 and 10.2.6 | Moderate | [Glob pattern amplification](https://github.com/advisories/GHSA-g3hv-75wg-m249) |

These are upstream build/tooling dependencies retained by supported Expo, Jest and ESLint ranges. Fixes require newer major versions outside those ranges. Broad overrides and `npm audit fix --force` have not been applied; npm's suggested forced Jest downgrade would replace the tested Jest 30 setup and needs a separate compatibility review.

### Exposure assessment

The dependency paths place these packages in filesystem/build, fingerprinting, test and lint tooling. Application screens and state utilities do not accept arbitrary glob patterns, upload files or call these packages. This is an assessment of the current code and dependency graph, not proof that every possible execution path is unreachable.

Keep build inputs and dependency changes under review. Malicious repository/build inputs can still consume tooling resources. CI has a 20-minute job timeout and read-only repository permissions. Track the upstream fixes, reassess if file uploads or user-controlled patterns are introduced, and repeat the audit before release. Moderate findings remain open maintenance work.

## Hermes runtime

The project was upgraded through SDK 57 to SDK 58 / React Native 0.88.1. Expo documents the original fix in [SDK 57 with React Native 0.86.2 or later](https://expo.dev/changelog/sdk-57#known-regressions). Doctor no longer reports the SDK 56 Hermes memory regression. No experimental engine workaround or Doctor exclusion is configured. Physical-device memory and lifecycle testing remains part of signed-build validation.

Doctor passed 19 of 20 checks. The only failed check could not establish a TLS connection to the Expo API to fetch the config schema. Repeat that online check before release; it was not disabled to obtain a green report.

## Recheck

Run `npm run audit:dependencies` and `npm run doctor` with registry and Expo API access. CI runs the same high/critical audit gate. After a dependency or runtime change, run `npm run validate`, `npm run export:web` and `npm run export:native`, followed by signed-device checks. Passing the audit threshold does not mean the moderate findings are resolved.
