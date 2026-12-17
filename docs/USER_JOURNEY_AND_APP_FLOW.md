# K53 App: Current User Journey and App Flow

Examination flow added **17 December 2026**: Practice → Open mock examinations → choose target code → available paper or four-question demonstration → editable/deferred runner → confirmation/expiry → separate section results and paged review. Save/exit preserves each mock and its absolute deadline; demonstration exit discards its volatile state. Planned unavailable papers are labelled, Test 1 is provisional development content, and Quick Play/preference/rewards are preserved.

Paper preparation follow-up, **17 December**: Open Test → optional paper-associated demonstration or Start full paper. A new examination clock starts only with the full paper. Finishing the demonstration offers Start/Resume for that same paper; exiting restores its preparation and explicit code. Existing saved-paper answers/deadlines keep running through demonstration. The demonstration is optional on every new start/restart; missing papers remain disabled. See EXAM_ENGINE for validated return links and publication limits.

_Reviewed: 16 December 2026 against `v1/dev` HEAD `8980ac8` plus local continuous-learning refinements. Current flows below; dated historical evidence remains in HANDOVER. Native/accessibility review pending._

The route map below is implemented. Current demo/mock behavior and publication gates are described in [EXAM_ENGINE](EXAM_ENGINE.md); [PRD](prd.md) owns current requirements and [ROADMAP](ROADMAP.md) owns approval status. [Legacy planning](prd.legacy-2026-07-29.md) is historical, not an alternative active journey specification.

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
|- exams/index.tsx (code prompt and papers at /exams)
|- exams/[id].tsx
|- exams/results.tsx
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
- Continuous Quick Play for learners/drivers, daily first-completion question count and saved continuation. Opening Home/setup earns no XP; the daily link opens the curated path.
- Saved practice continuation, or a recommendation from the existing learning-path logic.
- Learners opens Learn with Quick Play immediately alongside it; Drivers Preview is a direct preview link, while full practical driver learning is labelled Coming soon.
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
2. The primary Practice-tab experience is the five-level curated foundation. Each available level has a fixed published question set, learning objective and knowledge-area labels; a full submitted level unlocks the next regardless of score. The score guides revision. Mock Examination opens its separate code/paper selector without a progression lock.
3. Starting a level creates a saved attempt and pushes `/test/[id]` with its local ID. Replacing unfinished practice requires confirmation. Completed levels can be replayed; completion XP is not repeated.
4. Learn opens bounded free topic practice; Home's daily link opens the curated guided path with daily accumulation status. No custom configuration or random daily set is offered. Replacing an unfinished attempt requires explicit confirmation.

Within the runner:

- Restores the attempt's exact questions, answers and current position.
- New guided attempts show At your pace with no countdown; historical/free attempts retain their absolute deadline without extension.
- User answers question-by-question with immediate explanation visibility.
- Answers lock after feedback; the store also enforces locking and rejects expired answers.
- User navigates Previous/Next, submits with confirmation for unanswered questions, or saves/exits to Practice.
- Timed attempts auto-submit on focused/foreground expiry, including reopening; untimed guided attempts wait for explicit submission.

Submission is duplicate-safe. Results show saved answers, incorrect-only review, related Learn links, replay/continue, completed-attempt stars and preserved personal best. Guided first/latest/best results remain reviewable from performance records after ordinary history eviction. Partial submissions show no completion stars.

The bank is shared across vehicle routes. These are guided practice attempts, not an official examination configuration. The separate examination flow uses a development-only provisional source adapter; these questions do not join Quick Play.

**Daily qualification:** first-time full guided completions accumulate five questions for +25 XP once per local submission day. Replays on every day, free topic practice, partial/abandoned attempts and opening the app add no credit. Once all current levels are complete, new reviewed levels are needed for more daily credit; replay and Learn stay open. [GAMIFICATION](GAMIFICATION.md) owns exact rules.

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

See [ARCHITECTURE](ARCHITECTURE.md) for additive storage version 2, serialized writes, recovery, scoring and deadline validation.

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

## 6) Examination flow and future practical journey

### Learner examination expansion

Practice opens the implemented code/paper selector, preserving unfinished Quick Play. Demonstration is untimed and volatile. Mock answers stay editable with deferred correctness; submission/expiry produces separate section results and paged review. Only provisional HMV Test 1 is enabled in development; authoritative source/configuration/rights review is required before deployment.

```mermaid
flowchart TD
  A["Practice"] --> B["Untimed examination demonstration"]
  A --> C["Code and available paper selection"]
  C --> D["Preserve unfinished Quick Play"]
  D --> E["Create or resume identified attempt"]
  E --> F["Editable answers with deferred feedback"]
  F --> G["Section comparison and revision"]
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
- Demo/mock behavior and ordered diagrams are implemented locally; Test 1 suggestions/sections remain provisional and production selection is blocked. Driver Preview is presentation only.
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
11. Open daily Quick Play with unfinished practice and preserve it until explicit replacement. Complete levels 1+2+3 (six questions) for one daily bonus. Replays/free practice grant no daily credit; partial/abandoned levels neither advance nor count. Repeat after restoration to verify no duplicate reward.
12. Browse all Driver Preview classes and the sample report; confirm no progress or preference changes. Check earned/locked/future badge labels. Open Mock Examination, choose a code, verify missing papers are labelled and the Test 1 development preview preserves practice/rewards; check provisional sections and saved answer review.

This is a manual checklist, not a claim that it was rerun during documentation edits. Dated validation evidence is recorded in [PRODUCTION_READINESS](PRODUCTION_READINESS.md) and [HANDOVER](HANDOVER.md).

## Continuous-learning regression focus: 16 December 2026

Verify new guided no-countdown behavior and saved legacy timer behavior separately. Complete all answers with a low score: unlock advances and first XP follows 5+5. Replay correct then incorrect: best/stars remain, original mistake survives, no XP/daily credit. Restore after levels 1+2: daily count remains three; level 3 raises it to six and pays one bonus. Clear ordinary history: completion/best/mistake records remain; confirmed reset clears learning only. Home shows honest catalogue completion and unavailable further daily credit. Test 1/mode switching remains validation-pending under the separate examination assignment.
