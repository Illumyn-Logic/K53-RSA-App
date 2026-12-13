# K53 App: Current User Journey and App Flow

_Reviewed: 13 December 2026 against code baseline `54058fc`._

This is the implemented flow. Accepted future demo/mock direction is described in [EXAM_ENGINE](EXAM_ENGINE.md); task authorisation is recorded in [ROADMAP](ROADMAP.md). The earlier PRD remains [historical planning](prd.md).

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
|- study/[id].tsx
|- study/road_rules/[lessonId].tsx
|- study/road_signs/[signId].tsx
|- test/[id].tsx
|- test/results.tsx
|- learners-guide.tsx
|- resources.tsx
|- motorcycle.tsx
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
4. Selecting Continue to learning saves the profile and `onboardingCompleted = true`. Introduction skip alone does not complete setup.
5. App redirects to `/(tabs)/home`. FAQ and the suggested learning path are available on the journey screen.

### B) Returning User Journey (Home-Led)

1. User opens app.
2. After hydration, the completed setup redirects to `/(tabs)/home`.

Home shows:

- Quick stats (question count, tests taken, best score).
- XP/streak card and daily check-in action.
- Quick actions to Practice, Study, and Progress.
- Short resources preview and Motorcycle Path shortcut.

### C) Study Journey

1. User opens `/(tabs)/study`.
2. Light vehicles are the default; a saved heavy-vehicle or motorcycle preference is retained. Preference changes preserve unfinished practice.
3. The numbered path orders signs, road rules and controls. Recommendations choose an unpractised topic, then the lowest practice score; untouched topics have no invented score.
4. Category selection goes to `/study/[id]`: signs open the searchable/filtered illustration library, rules open searchable chapters/lessons, and controls show two introductory answer notes.
5. Sign and lesson details deep-link to related content, sources and matching practice. Rule self-checks do not award XP or scores.
6. Guidance and official resources are available; motorcycle learners also see the seven-module reading path with saved, duplicate-safe completion rewards.

### D) Practice Test Journey

1. User opens `/(tabs)/practice`.
2. User chooses category, question count and vehicle preference (`code8`/`code10`/`code1`, labelled with the corresponding learner categories).
3. The Practice screen selects/shuffles questions and creates a saved attempt, then pushes `/test/[id]` with its local ID. Replacing unfinished practice requires confirmation.

Within the runner:

- Restores the attempt's exact questions, answers and current position.
- Derives remaining time from the absolute 30-minute deadline; saving/exiting does not extend it.
- User answers question-by-question with immediate explanation visibility.
- Answers lock after feedback; the store also enforces locking and rejects expired answers.
- User navigates Previous/Next, submits with confirmation for unanswered questions, or saves/exits to Practice.
- Auto-submit occurs at expiry while the runner is focused, including when reopened after expiry; no background submission worker exists.

Submission is duplicate-safe and replaces the route with `/test/results?id=<result id>`. Results show percentage, the 80% learning target, elapsed time, weak categories and saved question/answer/illustration review. Practice again opens setup; it does not rely on navigation history.

The bank is shared across vehicle routes. These are guided practice attempts, not an official examination configuration. Demo/mock mode selection is not implemented.

### E) Progress Tracking Journey

1. User opens `/(tabs)/progress`.

Progress shows:

- XP/streak/badges summary.
- Aggregate practice stats (count, average, practice target reached).
- Weak categories derived from actual answers, including mixed results with snapshots.
- Latest 100 results with score bars and links to answer review.
- Confirmed progress reset and storage failure/retry guidance; setup and vehicle preference survive reset.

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

  E --> F[Tabs Study]
  E --> G[Tabs Practice]
  E --> H[Tabs Progress]
  E --> I[Motorcycle]

  F --> J[Resources]
  F --> I
  F --> K[Study Category /study/:id]

  G --> L["Practice runner /test/:id"]
  L --> M[Saved results and answer review]
  L -->|Save and exit| G
  M --> E

  H --> E
  J --> F
  I --> F
```

## 6) Current Limits and Proposed Work

- The 87 signs / 3 rules / 2 controls bank is materially unbalanced and shared across vehicle routes.
- Demo/mock modes, arbitrary examination diagrams, section pass rules and mode-specific statistics are proposed extensions, not implemented screens.
- Topic-level drills, persisted application checklists and readiness analytics remain proposals. Resource topic groups do not constitute per-question topic filtering.
- Instructor/rights review, current coverage and signed-device checks remain release gates. Current CI and upload-exclusion issues are tracked in [ROADMAP](ROADMAP.md).

## 7) Practical Test Script (Manual QA)

1. Fresh install or clear storage.
2. Launch app and verify onboarding appears.
3. Verify intro skip/back, journey choice and Continue to learning; only the final action completes setup and redirects home.
4. Go to Study, open a category, return.
5. Go to Practice, run a short test, submit.
6. Verify saved answer/illustration review, weak categories, answer locking, unanswered confirmation and single submission at expiry.
7. Open Progress and confirm new test history + updated stats.
8. Save/relaunch/resume unfinished practice and verify answers, position and original deadline. Returning users bypass completed onboarding.
9. Verify motorcycle module rewards are duplicate-safe and confirmed progress reset preserves setup/preferences; test failure behavior on signed devices before release.

This is a manual checklist, not a claim that it was rerun during documentation edits. Dated validation evidence is recorded in [PRODUCTION_READINESS](PRODUCTION_READINESS.md) and [HANDOVER](HANDOVER.md).
