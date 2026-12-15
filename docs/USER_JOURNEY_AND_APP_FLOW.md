# K53 App: Current User Journey and App Flow

_Reviewed: 15 December 2026 against `v1/dev` HEAD `2aa9f16` plus local UI/UX changes. Purpose: actual user flows with separately labelled targets. Status: local unit/browser evidence; native review pending._

The route map below is implemented. Accepted future demo/mock direction is described in [EXAM_ENGINE](EXAM_ENGINE.md); [PRD](prd.md) owns current requirements and [ROADMAP](ROADMAP.md) owns approval status. [Legacy planning](prd.legacy-2026-07-29.md) is historical, not an alternative active journey specification.

## 1) Route Map (Current)

```text
/
|- index.tsx (redirect gate)
|- (onboarding)/
|  |- _layout.tsx
|  |- index.tsx
|- (tabs)/
|  |- _layout.tsx
|  |- home.tsx
|  |- study.tsx
|  |- practice.tsx
|  |- progress.tsx
|  |- profile.tsx
|- study/[id].tsx
|- study/road_rules/[lessonId].tsx
|- study/road_signs/[signId].tsx
|- test/[id].tsx
|- test/results.tsx
|- learners-guide.tsx
|- resources.tsx
|- motorcycle.tsx
|- drivers-preview.tsx
|- about.tsx
|- +not-found.tsx
```

## 2) Entry and Session Gate

- App starts at `/`.
- The root layout explicitly hydrates and normalizes persisted Zustand state before exposing navigation; storage failures show a warning.
- `index.tsx` checks `onboardingCompleted` and the recovered/selected `userProfile`.
- First-time user: redirected to `/(onboarding)`.
- Returning user: redirected to `/(tabs)/home`.

## 3) Primary User Journeys

### A) First-Time Journey (Onboarding)

1. User opens app.
2. User sees three introduction screens, with next/previous, skip and Android back support.
3. Completing or skipping the introduction opens journey selection. Learner's Licence is available; Driver Licence is marked coming soon.
4. Learner users choose a route: light motor vehicle / Code 2, heavy motor vehicle / Code 3, or motorcycle / Code 1. The selected route is saved immediately, and the choice can be changed later.
5. The learner licence FAQ is presented as expandable questions. The suggested path recommends Road Signs, Road Rules and Controls while explicitly saying practice can begin in any topic.
6. Selecting Continue to learning saves the profile and `onboardingCompleted = true`. Introduction skip alone does not complete setup.
7. App redirects to `/(tabs)/home`.

### B) Returning User Journey (Home-Led)

1. User opens app.
2. After hydration, the completed setup redirects to `/(tabs)/home`.

Home shows:

- Greeting, K53 RSA positioning and saved vehicle context.
- Daily Quick Play with the required minimum, saved-set answer progress and setup entry. Opening Home or setup earns no XP.
- Saved practice continuation, or a recommendation from the existing learning-path logic.
- Learners opens Learn; Drivers is disabled Coming soon with a separate Driver Preview link.
- Quick Play shortcut, then XP/level/streak and recent completed practice with answer review.

Bottom navigation is **Learn | Practice | Home | Progress | Profile**. Learn retains the internal `study` route; returning users still open Home.

### C) Study Journey

1. User opens `/(tabs)/study`.
2. Every class uses the same recommended foundation. The existing light-vehicle preference fallback is retained for compatibility; saved heavy/motorcycle choices remain intact. Preference changes preserve unfinished practice. This supersedes vehicle-first learning policy, not stored identifiers.
3. The numbered path orders signs, road rules and controls. Recommendations choose an unpractised topic, then the lowest practice score; untouched topics have no invented score.
4. Category selection goes to `/study/[id]`: signs open the searchable/filtered illustration library, rules open searchable chapters/lessons, and controls show two shared introductory notes with temporary class browsing and a motorcycle modules link. Complete class-specific controls content is still pending.
5. Sign and lesson details deep-link to related content, sources and matching practice. Rule self-checks do not award XP or scores.
6. Guidance, official resources and the seven-module motorcycle reading path are available to every vehicle preference. Motorcycle learners receive an additional recommendation. Completion rewards retain existing behavior.

### D) Quick Play and Test

1. User opens `/(tabs)/practice`.
2. Quick Play is the configurable immediate-feedback activity. Test / Mock Examination is clearly Coming soon. User chooses a mixed/topic set, count and temporary vehicle class (`code8`/`code10`/`code1`, labelled with learner categories); this does not overwrite Profile's primary objective.
3. The Practice screen selects/shuffles questions and creates a saved attempt, then pushes `/test/[id]` with its local ID. Replacing unfinished practice requires confirmation.

Within the runner:

- Restores the attempt's exact questions, answers and current position.
- Derives remaining time from the absolute 30-minute deadline; saving/exiting does not extend it.
- User answers question-by-question with immediate explanation visibility.
- Answers lock after feedback; the store also enforces locking and rejects expired answers.
- User navigates Previous/Next, submits with confirmation for unanswered questions, or saves/exits to Practice.
- Auto-submit occurs at expiry while the runner is focused, including when reopened after expiry; no background submission worker exists.

Submission is duplicate-safe and replaces the route with `/test/results?id=<result id>`. Results show percentage, the 80% learning target, elapsed time, weak categories and saved question/answer/illustration review. Practice again opens setup; it does not rely on navigation history.

The bank is shared across vehicle routes. These are guided practice attempts, not an official examination configuration. Demo/mock assessment selection is not implemented; no provisional input is imported.

**Daily qualification:** Home opens the configured five-question mixed set, while any qualifying Quick Play configuration can earn the daily bonus. Complete every selected question and submit; opening/abandoning/incomplete or short activity earns no daily bonus. Current defaults are provisional economy choices, not permanent values. [GAMIFICATION](GAMIFICATION.md) is authoritative for exact XP, calendar/expiry, repeat/restoration and historical-record rules. It distinguishes retained normal practice-submission XP from daily eligibility.

### E) Progress Tracking Journey

1. User opens `/(tabs)/progress`.

Progress shows:

- XP/streak/badges summary.
- Aggregate practice stats (count, average, practice target reached).
- Weak categories derived from actual answers, including mixed results with snapshots.
- Latest 100 results with score bars and links to answer review.
- Confirmed progress reset and storage failure/retry guidance; setup and vehicle preference survive reset.

### F) Local Profile

Profile exposes the primary vehicle learning objective, earned/locked/future badge artwork, resources, privacy information and a link to the existing confirmed reset in Progress. It has no account/authentication or cloud sync. Vehicle preference changes leave saved attempt snapshots intact. Two historical badge IDs retain their meaning; other artwork is a future preview, with mock awards unavailable and no Road Ready certification.

### G) Driver Preview

Home's separate preview link opens a demonstration-only page. Users first select motorcycle, light or heavy locally. Pre-trip and road-test learning previews appear for all classes; alley docking is previewed for light/heavy and parallel parking for light only. Applicability and procedures require later verification; no official instruction is asserted. A clearly labelled sample report contains placeholder completion, assessed areas, improvement, feedback and next-step sections. This flow writes no progress, XP, badges or assessment history and preserves unfinished practice and the primary vehicle.

## 4) State and Persistence Flow

Global app state is managed in `store/useAppStore.ts`. Persisted fields include:

- `onboardingCompleted`
- `userProfile`
- `selectedVehicleType`
- `currentTest` (question/answer snapshots, position and absolute timestamps)
- `testHistory`
- `gamification`
- `completedModules`

Persistence uses AsyncStorage on native and localStorage on web.

### Test result lifecycle

1. `startTest` creates `currentTest` with question set and empty answers.
2. `answerQuestion` updates answer index in `currentTest.answers`.
3. `submitTest` computes score and weak areas, prepends a snapshot result to bounded `testHistory`, awards XP once, and clears `currentTest`. Normalization preserves valid legacy results; malformed review snapshots can be omitted without inventing answers.

See [ARCHITECTURE](ARCHITECTURE.md) for storage version 1, serialized writes, recovery, scoring and deadline validation.

## 5) Navigation Flow Diagram

```mermaid
flowchart TD
  A[App Launch] --> S[Hydrate saved state]
  S --> B{Setup complete?}
  B -->|No| C[Introduction and journey selection]
  C --> D[Continue to learning saves setup]
  D --> E[Tabs Home]
  B -->|Yes| E

  E --> F[Tabs Learn / study]
  E --> G[Tabs Practice]
  E --> H[Tabs Progress]
  E --> P[Tabs Profile]
  E --> V[Driver Preview: class selection]

  F --> J[Resources]
  F --> I["Motorcycle reading modules"]
  F --> K[Study Category /study/:id]

  G --> L["Practice runner /test/:id"]
  L --> M[Saved results and answer review]
  L -->|Save and exit| G
  M --> H

  H --> E
  J --> F
  I --> F
```

## 6) Target journeys: accepted direction, not implemented routes

### Learner examination expansion

Practice's Test entry will eventually select a reviewed independent set/configuration, preserve unfinished Quick Play, create or resume the correct mode-aware attempt, defer correctness during mock answering and produce reviewed section results/revision. Examination demonstration will explain the interface using approved examples with no learning/reward/history pollution. These are separate future behaviours under M3–M5; no new route names or schemas are approved by this diagram.

```mermaid
flowchart TD
  A["Practice"] --> B["Future examination demonstration"]
  A --> C["Future reviewed mock-set selection"]
  C --> D["Preserve unfinished Quick Play"]
  D --> E["Create or resume identified attempt"]
  E --> F["Editable answers with deferred feedback"]
  F --> G["Reviewed section results and revision"]
```

### Future practical training

The accepted conceptual flow is Home → Drivers → class → catalogue → guidance → future assessment → evidence-based report. Only the separate Driver Preview is implemented today. Class-specific procedures, completion criteria, instructor workflow and real reports require the reviews in [DRIVER_MODULES](DRIVER_MODULES.md).

```mermaid
flowchart TD
  A["Home"] --> B["Future full Drivers pathway"]
  B --> C["Vehicle class"]
  C --> D["Proposed module catalogue"]
  D --> E["Reviewed module guidance"]
  E --> F["Future evidenced assessment"]
  F --> G["Actual report and follow-up"]
```

## 7) Current limits

- The 87 signs / 3 rules / 2 controls bank is materially unbalanced and shared across vehicle routes.
- Demo/mock assessment modes, arbitrary examination diagrams, section pass rules and mode-specific statistics remain proposed. The Test entry is unavailable; Driver Preview is presentation only.
- Topic-level drills, persisted application checklists and readiness analytics remain proposals. Resource topic groups do not constitute per-question topic filtering.
- Instructor/rights review, current coverage and signed-device checks remain release gates. Current CI and upload-exclusion issues are tracked in [ROADMAP](ROADMAP.md).

## 8) Practical Test Script (Manual QA)

1. Fresh install or clear storage.
2. Launch app and verify onboarding appears.
3. Verify intro skip/back, journey choice and Continue to learning; only the final action completes setup and redirects home.
4. Go to Study, open a category, return.
5. Go to Practice, run a short test, submit.
6. Verify saved answer/illustration review, weak categories, answer locking, unanswered confirmation and single submission at expiry.
7. Open Progress and confirm new test history + updated stats.
8. Save/relaunch/resume unfinished practice and verify answers, position and original deadline. Returning users bypass completed onboarding.
9. Verify motorcycle module rewards are duplicate-safe and confirmed progress reset preserves setup/preferences; test failure behavior on signed devices before release.
10. Verify five tabs with Home central; Profile changes the primary vehicle while temporary controls/practice choices leave it unchanged.
11. Open daily Quick Play with unfinished practice and keep it; then explicitly replace it. Answer all five questions and submit; verify one daily bonus. Repeat a set and verify only normal practice XP. Partial/short/abandoned attempts must not earn the daily bonus.
12. Browse all Driver Preview classes and the sample report; confirm no progress or preference changes. Check earned/locked/future badge labels and unavailable mock entry.

This is a manual checklist, not a claim that it was rerun during documentation edits. Dated validation evidence is recorded in [PRODUCTION_READINESS](PRODUCTION_READINESS.md) and [HANDOVER](HANDOVER.md).
