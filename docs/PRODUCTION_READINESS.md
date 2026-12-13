# Production readiness

Updated: 29 November 2026.

This is an offline learning app built with Expo SDK 58, React Native 0.88.1 and React 19.3. The engineering checks below pass. A public release still needs content approval, application identity/signing, device testing and review of the remaining moderate tooling advisories.

## Implemented

- Explicit asynchronous hydration before navigation; legacy onboarding and progress migrate to storage version 1.
- Three illustrated introduction screens before journey selection, with skip, previous-step, Android back and screen-reader announcements. Setup completes only when the learner continues to learning; returning and migrated users bypass the introduction. The final action is above the optional FAQ.
- A light-vehicle-first Study route with saved heavy-vehicle and motorcycle alternatives. Signs, rules and controls follow a numbered path; recommendations choose an untried topic, then the lowest practice score. Untouched topics show no invented score. Review notes include the key answer and open practice with the matching category, including when the Practice tab is already mounted. Changing vehicle preference preserves unfinished practice.
- An 18-lesson road-rules guide across six searchable chapters, with deep links, number cards, selected-vehicle notes, common misunderstandings, revealable scenario explanations and official source references. Later infant-restraint, goods-vehicle speed and collision-reporting requirements correct older manual summaries. Self-checks do not award scores or XP. See [Road-rules content review](ROAD_RULES_CONTENT.md) for the exact material reviewed, source mapping and remaining coverage.
- A 956-illustration sign library with eight family filters, subgroup filters, code/meaning search, detail deep links, driver actions and connections to relevant rule lessons. Eighty-four illustrated questions extend the bank to 92; saved questions and answer review retain sign images. Asset provenance is generated and checked against the supplied archive. Every archive entry has a recorded editorial disposition; three withdrawn signal faces and four uncaptioned regional emblems remain excluded. S2/S3/S4 now correctly explain directional signal faces, and older saved phase questions retain accurate phase illustrations. See [Sign-library content review](SIGN_LIBRARY_CONTENT.md).
- Validation and safe defaults for saved state. Storage access, quota and corrupt JSON errors allow the app to continue with a visible warning. Failed storage is not overwritten automatically; an explicitly confirmed reset retries persistence and reports failure.
- Serialized persistence writes, bounded history (100 sets), saved practice answers, current position and absolute deadlines.
- Category-specific and mixed practice, unbiased question shuffling, truthful available counts and learner vehicle category names.
- Locked answers after feedback, deadline enforcement, confirmation for unanswered submission and duplicate-safe result/XP recording.
- Results identified by local record ID, answer review, actual time spent and topic scores including mixed sets.
- Local calendar check-ins, duplicate-safe module completion, accurate dashboard activity, and confirmed learning-data reset that preserves onboarding and vehicle preferences.
- Native safe-area layouts and CSS safe-area insets on web, scrollable screens, accessible controls, higher-contrast buttons/labels and a consistent light interface.
- No payment, maps, location, advertising or analytics integrations. Unused native dependencies have been removed.
- Jest regression suites, strict TypeScript, Expo ESLint, CI checks and production JS exports for web, Android and iOS.
- Preview and production EAS build profiles, SPA hosting fallback, and exclusion of raw manuals, media, local tooling and signing secrets from EAS upload. The upload rules retain all `.gitignore` protections and use generated native projects.
- Supported SDK upgrades through 57 to 58, modern component prop types, async interaction tests and explicit compatible native animation/gesture versions.

## Release gates

1. **Content:** The published question bank has 92 questions, including 84 illustrated sign questions. Expand and have a qualified South African K53 instructor review each question, correct answer, explanation and sign illustration, and confirm artwork reuse rights. The 34 SNA questions in `data/sna-practice.json` remain local reference material outside the public repository, along with the raw `docs/_/` and `data/_/` archives. Seven sign entries are explicitly withheld in data/signReview.json. Review answers, crops, usage rights and category mapping before further integration. One existing urban speed-limit answer was corrected against the official NaTIS manual.
2. **Exam coverage:** The 80% score is a practice goal. Implement the official section allocation and pass requirements only after verifying current authority requirements. Vehicle preference labels the practice record; the current question pool is shared. Add verified vehicle-specific questions before advertising category-specific exam simulation.
3. **Device testing:** Build signed Android and iOS previews. Verify first install, migration from an older build, safe areas, accessibility/font scaling, Android back, background expiry, force close/resume, offline start and low-storage behavior. Validate release splash screens on actual release builds, as Expo recommends.
4. **Identity and signing:** Set the owner's unique Android package and iOS bundle identifier in `app.json`, link the intended EAS project, and configure signing credentials. These require the project owner's intended identifiers and account.
5. **Store assets and privacy:** Confirm final icons/screenshots, age/content rating, publisher/contact details, material licences and store privacy declarations. Publish an externally accessible privacy policy matching the final build. The in-app information page describes this version's device-only learning data.
6. **Operations:** Assign support and content review ownership. If remote services, analytics, crash reporting, accounts or payments are added, document their privacy and failure behavior and update store declarations. Reassess backups/export if progress needs to survive device loss.
7. **Security and configuration:** Track the remaining moderate build/tooling findings in [Dependency security review](DEPENDENCY_SECURITY.md). Repeat Expo Doctor's online config-schema check in an environment that can reach the Expo API; the local attempt failed during TLS connection setup. CI includes Doctor and an audit that fails on high/critical findings.

## Runtime compatibility

Dependencies match the published Expo 58.0.26 compatibility manifest, including React Native 0.88.1, React 19.3, Reanimated 4.7.1, Worklets 0.13.0 and Gesture Handler 3.3.x. Native dependency versions were checked throughout the lockfile, including transitive packages. Explicit pins prevent optional peers from selecting unsupported native versions.

The SDK 56 documentation required by `AGENTS.md` was reviewed before code changes, followed by the SDK 57/58 release and migration guides. The SDK 56 Hermes memory regression is addressed by the supported runtime upgrade; Doctor no longer reports it. No experimental engine workaround, legacy TypeScript API opt-out or Doctor exclusion is configured.

Restart Metro with `npm start -- --clear` after upgrading. Rebuild existing development clients for the new SDK; JavaScript export does not update an installed native binary.

## Validation

### Latest recorded checks

TypeScript, lint, regression tests, production JS exports and browser flows were checked on 29 November 2026. Dependency compatibility, Expo Doctor and security results below retain the 19 November 2026 snapshot; the onboarding and study changes add no app dependencies.

| Check | Result |
| --- | --- |
| TypeScript and ESLint | Passed; zero lint warnings |
| Regression suites | 92 tests passed across eleven suites, including complete sign-ledger coverage, content/asset references, family/subgroup search, special-character sign IDs, directional signal corrections, legacy phase-question save/restore/result review, road-rules content, self-check state, onboarding and study/practice handoff; 94.05% line coverage for the store and core utilities |
| Sign asset provenance | All 956 published PNGs match the archive byte-for-byte; 5,011,582 bytes (4.78 MiB) of bundled artwork. The ledger accounts for all 963 source records. Source/asset checks run in `npm run validate` |
| Web production export | Passed; output in `dist/` |
| Android and iOS production JS exports | Passed; Hermes bundles in `dist-native/` |
| Packaged sign artwork | All 956 published PNGs are present byte-for-byte in each of the web, Android and iOS exports |
| Headless Edge, 320 × 568, 390 × 844 and 1280 × 900 | Passed introduction layouts, small-screen scrolling, keyboard activation, back/skip, journey completion and returning-user routing. Study checks cover light-vehicle default, checked radio states, saved vehicle choice after reload, rider modules, key answers, returns to the existing tabs and repeated topic-to-practice category changes. Road-rules checks cover course/lesson layouts, search and no-result recovery, source links, self-check expansion/reset, next lesson, retained course search, final/invalid lesson deep links and practice handoff. Sign-library checks cover responsive grids, actual PNG loading, search, family and subgroup filters, parentheses/plus-sign IDs, empty-state recovery, sign/rule navigation, unpublished-ID recovery and practice handoff. Illustrated practice checks cover checked/locked answers, save/reload/resume and saved result images. Also passed dashboard, submission and saved answer review, invalid-result recovery, resources/guide/privacy/progress routes, reset followed by reload, tab-font readiness and desktop layout; no uncaught browser exceptions |
| Lockfile alignment | Manifest dependency ranges match; all installed versions covered by Expo's compatibility manifest match their SDK ranges |
| Expo Doctor | 19/20 passed; only the online config-schema check failed because the TLS connection to the Expo API could not be established |
| Dependency advisories | Zero critical/high and four moderate direct package/version advisory matches; `npm audit --audit-level=high` passed and reported 27 moderate findings including inherited chains |

These checks verify application logic and JavaScript artifacts. They do not replace content approval or compiled, signed-device validation.

### Run the checks

Use Node.js 24 LTS and npm. Windows PowerShell users whose execution policy blocks `npm.ps1` can use `npm.cmd`.

```sh
npm ci --no-audit --no-fund
npm run validate
npx expo install --check
npm run doctor
npm run audit:dependencies
npm run export:web
npm run export:native
```

The CI workflow runs TypeScript, lint with zero warnings, all regression suites with coverage thresholds, Expo dependency compatibility, Expo Doctor, dependency auditing and production JS exports. Security auditing is separate from dependency installation and fails on high/critical findings. Native JS export is not a compiled, signed Android or iOS build.

```sh
npx eas-cli build --profile preview --platform android
npx eas-cli build --profile preview --platform ios
npx eas-cli build --profile production --platform all
```

EAS commands require the project owner's account, final application identifiers and signing credentials. No cloud build, store upload or deployment is performed by the hardening changes.

## Web hosting

The web build uses `web.output: single` because practice sessions and results are device-local dynamic routes. Deploy `dist/` and configure the host to serve `index.html` for app routes. Netlify-style `public/_redirects` and `public/_headers` are supplied; other hosts need equivalent configuration. Serve over HTTPS. This version does not install a web service worker; a web cold start still needs the hosted app assets to be reachable. Installed native apps bundle their learning content.

## Data behavior

Results retain question and answer snapshots for review, while history is capped at 100 sets. XP is lifetime progress until reset. AsyncStorage and localStorage hold non-sensitive learning records; no authentication secrets are stored. Confirmed reset writes cleared learning records while preserving onboarding and vehicle preferences, including after an earlier storage error. If that write fails, the app warns that old saved records may return and offers retry guidance. Clearing browser data or uninstalling may erase progress; cloud synchronization is not implemented.

## Sources

- [Expo SDK 56](https://docs.expo.dev/versions/v56.0.0/)
- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/)
- [SDK 58 release and migration notes](https://expo.dev/changelog/sdk-58)
- [Router migration to SDK 58](https://docs.expo.dev/router/migrate/sdk-57-to-58/)
- [Web and native safe areas](https://docs.expo.dev/develop/user-interface/safe-areas/)
- [EAS upload exclusions](https://docs.expo.dev/build-reference/easignore/)
- [Expo unit testing](https://docs.expo.dev/develop/unit-testing/)
- [Expo's Hermes regression and fixed runtime versions](https://expo.dev/changelog/sdk-57#known-regressions)
- [NaTIS learner driver manuals](https://www.natis.gov.za/index.php/downloads/learner-driver-manual)
- [Government learner licence application information](https://www.gov.za/services/driving-licence/apply-learners-licence)
