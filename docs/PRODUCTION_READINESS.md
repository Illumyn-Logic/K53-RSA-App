# Production readiness

Examination update **17 December 2026** (ADR-021): local demo/mock behavior exists, not deployment approval. Verify Test 1 answers, class/category mapping, timing/section targets, original diagram/alt quality, rights and source privacy before deployment. The development selector does not establish that static imports are excluded from production bundles; inspect packaging locally under approved M2 tooling before any distribution/upload. Installed CLI corruption and missing route-generation tooling remain engineering blockers; no dependency repair or cloud operation was performed.

Documentation reviewed: **16 December 2026** against `v1/dev` HEAD `8980ac8` plus pending refinements. **Purpose:** authoritative release gates and dated evidence. **Status:** useful local implementation evidence exists; production release is not cleared. Earlier checks remain explicitly historical. Related: [PRD](prd.md), [roadmap](ROADMAP.md), [handover](HANDOVER.md).

This is an offline-first road-knowledge/learner education app with a future Drivers pathway, built with Expo SDK 58, React Native 0.88.1 and React 19.3. The final 16 December tests passed, while its latest export was blocked by an unreadable installed CLI file and full validation stopped on two generated-hook warnings. Latest examination evidence belongs in HANDOVER. Read-only inspection of the shared checkpoint's CI still shows Expo compatibility failure before its later gates. EAS/intake exclusions, content rights/verification, identity/signing, devices/accessibility and current security evidence remain gates. M2 / Issue #2 and M3 / Issue #3 are not closed by the refinements or prepared architecture. No dependencies, build protections, source publication or cloud operations changed.

## Implemented

- Explicit asynchronous hydration before navigation; legacy onboarding and progress migrate additively to storage version 2, preserving practice.
- Three introduction screens before journey/vehicle selection, with skip, previous-step, Android back and announcements. Expandable FAQ and suggested path precede the final Continue action; only that action completes setup. Returning/migrated users bypass the introduction.
- Five tabs with Home central and a local Profile. Learn keeps `study` routes and the shared signs/signals/markings → rules → controls foundation without locks. The light default is a compatibility fallback, not the former learning priority. Actual scores drive revision; controls/practice browsing can be temporary without overwriting primary preference. All preferences retain access to motorcycle reading. [Learning framework](LEARNING_FRAMEWORK.md) records scope and limits.
- An 18-lesson road-rules guide across six searchable chapters, with deep links, number cards, selected-vehicle notes, common misunderstandings, revealable scenario explanations and official source references. Later infant-restraint, goods-vehicle speed and collision-reporting requirements correct older manual summaries. Self-checks do not award scores or XP. See [Road-rules content review](ROAD_RULES_CONTENT.md) for the exact material reviewed, source mapping and remaining coverage.
- A 956-illustration sign library with eight family filters, subgroup filters, code/meaning search, detail deep links, driver actions and connections to relevant rule lessons. Eighty-four illustrated questions extend the bank to 92; saved questions and answer review retain sign images. Asset provenance is generated and checked against the supplied archive. Every archive entry has a recorded editorial disposition; three withdrawn signal faces and four uncaptioned regional emblems remain excluded. S2/S3/S4 now correctly explain directional signal faces, and older saved phase questions retain accurate phase illustrations. See [Sign-library content review](SIGN_LIBRARY_CONTENT.md).
- Validation and safe defaults for saved state. Storage access, quota and corrupt JSON errors allow the app to continue with a visible warning. Failed storage is not overwritten automatically; an explicitly confirmed reset retries persistence and reports failure.
- Serialized persistence writes, bounded history (100 sets), saved practice answers, current position and absolute deadlines.
- Category-specific and mixed practice, unbiased question shuffling, truthful available counts and learner vehicle category names.
- Locked answers after feedback, deadline enforcement, confirmation for unanswered submission and duplicate-safe result/XP recording.
- Results identified by local record ID, answer review, actual time spent and topic scores including mixed sets.
- Submitted-activity daily rewards, duplicate-safe authored-module reading rewards, actual dashboard activity and confirmed learning reset preserving setup/preferences. [Gamification](GAMIFICATION.md) owns exact current rules, late-expiry treatment, historical awards and open economy decisions.
- Supplied PNG icons, truthful earned/locked/future badges and a class-selected Driver Preview with illustrative modules/report. Full Drivers remains unavailable. ADR-021 adds demonstration and a labelled development-only HMV Test 1 preview; all source answers/configuration/rights remain unverified and production selection is blocked. [Design system](DESIGN_SYSTEM.md) and [driver modules](DRIVER_MODULES.md) define their boundaries.
- Native safe-area layouts and CSS safe-area insets on web, scrollable screens, accessible controls, higher-contrast buttons/labels and a consistent light interface.
- No payment, maps, location, advertising or analytics integrations. Unused native dependencies have been removed.
- Jest regression suites, strict TypeScript, Expo ESLint, CI checks and production JS exports for web, Android and iOS.
- Preview and production EAS build profiles, SPA hosting fallback, generated native projects and upload exclusions for manuals, archive folders, local tooling and signing secrets. The exclusions do not yet mirror every Git protection: `data/sna-practice.json` is missing from `.easignore` (ENG-002). Verify protection for provisional examination packages before intake/build uploads.
- Supported SDK upgrades through 57 to 58, modern component prop types, async interaction tests and explicit compatible native animation/gesture versions.

## Release gates

1. **Content:** The published question bank has 92 questions, including 84 illustrated sign questions. Expand and have a qualified South African K53 instructor review each question, correct answer, explanation and sign illustration, and confirm artwork reuse rights. The 34 SNA questions in `data/sna-practice.json` remain local reference material outside the public repository, along with the raw `docs/_/` and `data/_/` archives. Seven sign entries are explicitly withheld in data/signReview.json. Review answers, crops, usage rights and category mapping before further integration. One existing urban speed-limit answer was corrected against the official NaTIS manual.
2. **Exam coverage:** The 80% score is a practice goal. Implement the official section allocation and pass requirements only after verifying current authority requirements. Vehicle preference labels the practice record; the current question pool is shared. Add verified vehicle-specific questions before advertising category-specific exam simulation.
3. **Device testing:** Build signed Android and iOS previews. Verify first install, migration from an older build, safe areas, accessibility/font scaling, Android back, background expiry, force close/resume, offline start and low-storage behavior. Validate release splash screens on actual release builds, as Expo recommends.
4. **Identity and signing:** Set the owner's unique Android package and iOS bundle identifier in `app.json`, link the intended EAS project, and configure signing credentials. These require the project owner's intended identifiers and account.
5. **Store assets and privacy:** Confirm final icons/screenshots, age/content rating, publisher/contact details, material licences and store privacy declarations. Publish an externally accessible privacy policy matching the final build. The in-app information page describes this version's device-only learning data.
6. **Operations:** Assign support and content review ownership. If remote services, analytics, crash reporting, accounts or payments are added, document their privacy and failure behavior and update store declarations. Reassess backups/export if progress needs to survive device loss.
7. **Security and configuration:** Resolve the current compatibility and upload-exclusion issues in [ROADMAP](ROADMAP.md), then refresh [Dependency security review](DEPENDENCY_SECURITY.md). The 19 November Doctor attempt failed its online config-schema check during TLS setup. CI is configured for Doctor and a high/critical audit gate, but the 13 December run stopped before them; their current results remain unverified.

### UI/UX release checks

| Criterion | Existing 15 December evidence | Still required |
| --- | --- | --- |
| Navigation / dashboard | Unit/browser five-tab Home order, onboarding continuation and saved practice/configuration | Native back/deep links and dashboard usability on signed devices |
| Cross-vehicle access | Controls/Practice/Profile tests preserve snapshots/preference; motorcycle access retained | Complete class-specific content/requirements review |
| Daily reward integrity | Unit calendar/partial/short/abandoned/repeat/restore guards; browser qualifying submission/reload | Product decision on final defaults/economy and late-expiry/date policy |
| Saved-state compatibility | Legacy version-1 hydration and result/snapshot preservation tests | Real upgrades, force-close, low-storage/reset failures on devices |
| Accessibility | Semantics/source review, one browser Enter activation and clear text states | Full keyboard traversal, screen readers, native large fonts and contrast audit |
| Responsive layouts | 320/390-pixel Practice without page overflow; 48-pixel web pickers; mobile/desktop captures | Physical Android/iOS, tablets, safe areas and orientation/scale review |
| Icons / badges | Static PNG export, loaded browser images and earned/locked/future tests | Full asset/contrast review; approve future award eligibility before activation |
| Driver Preview isolation | Unit/browser class display and unchanged saved state | Review practical class applicability/instruction before real training publication |
| Content eligibility | Maintained catalogue/ledger preserved; provisional inputs not selected | Rights, current authority/instructor review and explicit new-content publication contract |

Workflow clarification, 16 December 2026 (`8980ac8`): the owner deliberately transferred and committed `data/Demo-Mock/` as development/reference input. Its JSON and referenced media paths were structurally inspected; accuracy, reuse rights, learner-publication eligibility and build-upload scope remain open. Preserve originals/provenance in place and follow the [manual resource workflow](PROJECT_CONTEXT.md#manual-resource-workflow). Resolve appropriate upload exclusions alongside the SNA gap without automatic relocation/deletion. Repository tracking and file presence do not clear learner-content or release gates; a JavaScript export does not verify source-upload scope.

## Runtime compatibility

The installed baseline is Expo 58.0.26, React Native 0.88.1, React 19.3, Reanimated 4.7.1, Worklets 0.13.0 and Gesture Handler 3.3.x. The 19 November lockfile/compatibility snapshot passed, but this is no longer evidence of a passing current compatibility gate: [main CI on 13 December](https://github.com/Illumyn-Logic/K53-RSA-App/actions/runs/49081521283) requested updates for seven packages and exited 1. Exact observed expectations and the bounded remediation proposal are maintained under ENG-001 in [ROADMAP](ROADMAP.md). No packages or pins were changed for context alignment.

Historically, SDK 56 documentation was reviewed before the supported SDK 57/58 upgrades. The 19 November Doctor snapshot no longer reported the earlier Hermes regression. [AGENTS.md](../AGENTS.md) now points implementation work to the installed SDK 58 documentation. No experimental engine workaround, legacy TypeScript API opt-out or Doctor exclusion is configured.

Restart Metro with `npm start -- --clear` after upgrading. Rebuild existing development clients for the new SDK; JavaScript export does not update an installed native binary.

## Validation

### Examination demo evidence: 17 December 2026

Current execution evidence and exact commands are in the latest [HANDOVER](HANDOVER.md). Structural source checks, mode-isolation/migration/media/UI tests and protected-source/document review are included; earlier failed/time-limited runs are recorded explicitly. Installed CLI corruption and missing route-generation tooling still block normal export/regeneration, with no current signed-device or browser claim. The development preview does not clear content, packaging, compatibility, security or deployment gates. The dated evidence below remains historical.

### Continuous-learning evidence: 16 December 2026

Current working-tree behavior is recorded in [HANDOVER](HANDOVER.md) and ADR-020. The earlier same-date checkpoints below describe earlier code/policies.

| Check | Actual current result |
| --- | --- |
| `npm.cmd run validate` | Sign verification (956 reviewed / 963 source) and TypeScript passed; full lint failed on the two existing generated-hook unused-variable warnings; chained coverage skipped |
| `npm.cmd run test:coverage` | Passed separately: 18 suites / 168 tests, 93.170 seconds; statements 93.49%, branches 91.45%, functions 91.13%, lines 97.39%; unchanged thresholds |
| Scoped source lint | `npm.cmd exec --offline -- eslint app components store utils types data/quickPlayContent.ts scripts/review-exam-package.cjs __tests__ jest.config.cjs --max-warnings=0` passed |
| Offline web export | Blocked before bundling: installed Expo CLI `getDebuggerType.js` is unreadable (`UNKNOWN`, errno -4094). Same error with broader file access; PowerShell reports the file/directory as corrupted and unreadable. No dependency repair/install or manifest change performed |
| Current browser / responsive review | Not run because a current export could not be produced. Prior screenshots are historical. Unit navigation/runner/results regressions passed; this does not establish current browser or physical-device readiness |
| Documentation/source scope | Relative-link, consistency, public-safe context and protected-source checks passed; no original dataset/asset, dependency, ignore or CI changes |

The initial full coverage run had one five-second cold Study render timeout (166 passed / one failed). That complete seven-test suite then passed alone; the final full run above passed without changing timeouts or thresholds. Current Doctor, online compatibility/security audit, native exports/signed devices and Test 1/mode isolation were not run for this assignment. Existing M2 and content/release gates remain open. Restore the unreadable locked tooling only in a separately approved repair, then repeat export/browser review.

### Earlier refinement evidence (before ADR-019/020): 16 December 2026

| Check | Actual result |
| --- | --- |
| `npm.cmd run validate` | Signs 956/963 and TypeScript passed; full lint exited 1 on the same two generated-hook warnings; chained Jest skipped |
| `npm.cmd run test:coverage` | Final standalone run passed **14 suites / 130 tests**, 72.301 seconds; statements 92.05%, branches 94.70%, functions 89.28%, lines 95.47%; reward/path/daily helpers 100% |
| Source lint | `npm.cmd exec --offline -- eslint app components store utils types scripts/review-exam-package.cjs __tests__ jest.config.cjs --max-warnings=0` passed |
| Local web export | `$env:EXPO_OFFLINE='1'; npm.cmd run export:web` passed, exit 0; 1,919 modules / 1,035 assets, 2.3 MB web entry; no cloud upload |
| Package audit | `node scripts/review-exam-package.cjs` passed structural checks; no answer/rights/publication approval implied |
| GitHub read-only review | [Checkpoint CI run](https://github.com/Illumyn-Logic/K53-RSA-App/actions/runs/49504591710) for `8980ac8`: install and application validation passed; Expo compatibility failed; Doctor, audit and exports skipped. This does not validate the new uncommitted changes |

Initial runs exposed two assertions for changed labels/rewards and intermittent cold-render timeouts in sign/Study tests while other review processes ran. Assertions were updated to the new contract; final standalone coverage passed without timeout/threshold changes. Detailed browser, documentation and scope checks are in the latest handover. Physical-device/signed-build, native assistive technology and current online security checks remain pending.

### Historical implementation evidence: 15 December 2026

These commands were executed for the preceding UI/UX assignment, not rerun solely for this documentation-only alignment. Working source is unchanged by the documentation task.

| Check | Actual result |
| --- | --- |
| `npm.cmd run validate` | Sign assets (956/963) and TypeScript passed; lint exited 1 on existing `crypto` / `serializedToolInput` warnings in the generated modernize hook; chained Jest skipped |
| `npm.cmd run test:coverage` | **108 tests / 12 suites passed**; statements 90.79%, branches 93.60%, functions 87.36%, lines 94.76%; daily helper 100%; thresholds unchanged |
| `npm.cmd run typecheck` | Passed after final UI adjustments |
| `npm.cmd exec --offline -- eslint app components store utils __tests__ jest.config.cjs --max-warnings=0` | Passed; separate scoped check, not a full-repository lint pass |
| `$env:EXPO_OFFLINE='1'; npm.cmd run export:web` | Final plain-output run passed with explicit native exit 0; 1,917 modules / 1,035 assets, 2.3 MB entry. An intermediate redirected run had ambiguous shell exit 1 and is not counted as a pass |
| Isolated browser | Onboarding → Home → five-question set → all answers/submission → reload; 40% synthetic result earned 55 XP; saved reward/result retained; preview class switching left storage unchanged; Profile rendered |
| Browser layout / input | Practice at 320/390 pixels had no page-level overflow; three pickers measured 48 pixels; Enter activated Daily Quick Play; actual after screenshots in [UI/UX report](UI_UX_IMPLEMENTATION.md) |
| Native export / signed devices / online compatibility/security | Not rerun under this scope; earlier dates below remain historical; M2/release gates open |

### Earlier evidence, retained with original dates

The 13 December audit ran `npm.cmd run validate` successfully on `f90e605`; `54058fc` has the identical application tree. The table below is preserved historical evidence, superseded for current local UI tests/web export by the 15 December table. Native exports retain 29 November dates; Doctor/security retain 19 November dates. Remote compatibility remains the recorded 13 December failure, not a fresh remote check.

| Check | Result |
| --- | --- |
| TypeScript and ESLint | Passed in the 13 December audit; zero lint warnings |
| Regression suites | 92 tests passed across eleven suites, including complete sign-ledger coverage, content/asset references, family/subgroup search, special-character sign IDs, directional signal corrections, legacy phase-question save/restore/result review, road-rules content, self-check state, onboarding and study/practice handoff; 94.05% line coverage for the store and core utilities |
| Sign asset provenance | All 956 published PNGs match the archive byte-for-byte; 5,011,582 bytes (4.78 MiB) of bundled artwork. The ledger accounts for all 963 source records. Source/asset checks run in `npm run validate` |
| Web production export | Passed on 29 November; output in `dist/`; not rerun during the audit/documentation milestone |
| Android and iOS production JS exports | Passed on 29 November; Hermes bundles in `dist-native/`; not signed builds |
| Packaged sign artwork | Verified on 29 November: all 956 published PNGs present byte-for-byte in each web, Android and iOS export |
| Headless Edge, 320 × 568, 390 × 844 and 1280 × 900 | Passed introduction layouts, small-screen scrolling, keyboard activation, back/skip, journey completion and returning-user routing. Study checks cover light-vehicle default, checked radio states, saved vehicle choice after reload, rider modules, key answers, returns to the existing tabs and repeated topic-to-practice category changes. Road-rules checks cover course/lesson layouts, search and no-result recovery, source links, self-check expansion/reset, next lesson, retained course search, final/invalid lesson deep links and practice handoff. Sign-library checks cover responsive grids, actual PNG loading, search, family and subgroup filters, parentheses/plus-sign IDs, empty-state recovery, sign/rule navigation, unpublished-ID recovery and practice handoff. Illustrated practice checks cover checked/locked answers, save/reload/resume and saved result images. Also passed dashboard, submission and saved answer review, invalid-result recovery, resources/guide/privacy/progress routes, reset followed by reload, tab-font readiness and desktop layout; no uncaught browser exceptions |
| Remote CI / compatibility | 13 December main and PR runs passed `npm run validate`, then failed `expo install --check`; Doctor, audit and exports were skipped. ENG-001 remains open |
| Expo Doctor | 19 November snapshot: 19/20 passed; online config-schema check failed during TLS setup. No fresh online result |
| Dependency advisories | 19 November snapshot: zero critical/high and four moderate direct package/version matches; audit threshold passed with 27 moderate findings including inherited chains. No fresh audit |
| EAS upload exclusions | 13 December inspection: local SNA JSON lacks an EAS exclusion despite Git protection; no cloud upload/archive build performed. ENG-002 remains open |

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

The CI workflow is configured to run TypeScript, lint with zero warnings, all regression suites with coverage thresholds, Expo compatibility, Doctor, dependency auditing and production JS exports. A failed earlier step skips later ones, as happened on 13 December. Preserve all gates during remediation. Security auditing is separate from installation and fails on high/critical findings. Native JS export is not a compiled, signed Android or iOS build. Network-dependent checks/installations and later build/publish operations require the owner's applicable approval.

```sh
npx eas-cli build --profile preview --platform android
npx eas-cli build --profile preview --platform ios
npx eas-cli build --profile production --platform all
```

EAS commands require the project owner's account, final application identifiers, signing credentials and explicit approval. Resolve ENG-002 and inspect upload contents locally before a cloud build. No cloud build, upload or deployment is performed by the documentation milestone.

## Web hosting

The web build uses `web.output: single` because practice sessions and results are device-local dynamic routes. Deploy `dist/` and configure the host to serve `index.html` for app routes. Netlify-style `public/_redirects` and `public/_headers` are supplied; other hosts need equivalent configuration. Serve over HTTPS. This version does not install a web service worker; a web cold start still needs the hosted app assets to be reachable. Installed native apps bundle their learning content.

## Data behavior

Results retain question and answer snapshots for review, while history is capped at 100 sets. XP is lifetime progress until reset. AsyncStorage and localStorage hold non-sensitive learning records; no authentication secrets are stored. Confirmed reset writes cleared learning records while preserving onboarding and vehicle preferences, including after an earlier storage error. If that write fails, the app warns that old saved records may return and offers retry guidance. Clearing browser data or uninstalling may erase progress; cloud synchronization is not implemented.

## Sources

- [Expo SDK 56: historical upgrade reference](https://docs.expo.dev/versions/v56.0.0/)
- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/)
- [SDK 58 release and migration notes](https://expo.dev/changelog/sdk-58)
- [Router migration to SDK 58](https://docs.expo.dev/router/migrate/sdk-57-to-58/)
- [Web and native safe areas](https://docs.expo.dev/develop/user-interface/safe-areas/)
- [EAS upload exclusions](https://docs.expo.dev/build-reference/easignore/)
- [Expo unit testing](https://docs.expo.dev/develop/unit-testing/)
- [Expo's Hermes regression and fixed runtime versions](https://expo.dev/changelog/sdk-57#known-regressions)
- [NaTIS learner driver manuals](https://www.natis.gov.za/index.php/downloads/learner-driver-manual)
- [Government learner licence application information](https://www.gov.za/services/driving-licence/apply-learners-licence)
