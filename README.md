# K53 RSA App

A mobile learning app for preparing for the South African K53 learner licence process. The app combines study material, practice tests, performance tracking, and gamified learning in a single Expo + React Native experience.

The published bank has 92 practice questions shared across vehicle categories, including 84 illustrated sign questions. Its 87 signs / 3 rules / 2 controls distribution is a significant coverage gap. The sign library contains 956 illustrations from the supplied 963-record archive; three withdrawn signal faces and four uncaptioned regional emblems are excluded with recorded reasons. The 80% practice goal is a learning aid. Content expansion, instructor review and signed-device testing remain release requirements; see [Production readiness](docs/PRODUCTION_READINESS.md).

For shared development context, start with [Project context](docs/PROJECT_CONTEXT.md), [Roadmap](docs/ROADMAP.md) and the latest [Handover](docs/HANDOVER.md). The owner approved the documentation milestone; dependency repairs and demo/mock implementation remain separate work. Remote CI currently stops at Expo compatibility checks, and an EAS exclusion gap needs repair before uploading local source inputs.

This project is designed to help users learn:
- road rules
- traffic signs
- vehicle controls
- motorcycle-specific rules and preparation
- the official learner licence journey

---

## Project summary

The app is built as a lightweight, content-driven learner prep app. Users can:
- complete onboarding on first launch
- browse category-based study material
- take randomized practice tests
- see explanations after answering questions
- review weak areas and score progress
- check XP, streaks, badges, and test history
- explore learner guidance and resources pages

The app is intentionally structured for easy expansion: content is stored in JSON files, the app logic is centralized in Zustand state, and routing follows Expo Router conventions.

---

## Product goals

The current implementation aims to provide a complete learning loop for K53 preparation:

1. Learn core concepts through study sections and resources.
2. Practice questions by category and save the learner's vehicle preference.
3. Receive immediate feedback and explanations.
4. Track mastery and progress over time.
5. Encourage ongoing study via streaks and XP.
6. Present the learner licence journey in a simple, approachable way.

---

## Core features

### Onboarding
- three first-run introduction screens covering study topics, answer review and saved practice
- skip, previous-step and Android back navigation before journey selection and the learner’s licence guide
- complete and save onboarding only after choosing to continue to learning; skipping the intro keeps setup open
- redirect returning users directly to home

### Home dashboard
- level and XP tracking
- daily check-in reward mechanic
- quick actions for practice, study, and progress
- recent test history summary
- resource previews

### Study mode
- a saved learner route, with light vehicles first and separate heavy-vehicle and motorcycle choices
- a numbered Road Signs → Rules of the Road → Vehicle Controls path
- recommendations based on untried topics, then the lowest practice score
- introductory notes with key answers, explanations and links to practise the same topic
- untouched topics labelled “Not practised yet” and scores from completed practice

### Practice tests
- question bank from selected category
- study-topic links select the matching practice category while preserving unfinished practice until replacement is confirmed
- configurable question count
- learner vehicle preference (Code 2 light, Code 3 heavy, Code 1 motorcycle)
- per-question explanation after selection
- countdown timer
- saved scores, answer review and progress against the 80% practice goal

### Progress tracking
- score history
- average score
- practice-goal counts
- weak areas summary
- streak and badge tracking

### Learning resources
- learner’s licence guide
- resources page with topic summaries
- motorcycle practice path page
- source references to official K53 material and manuals

---

## User journey

The flow is designed around a simple learner path:

1. App opens
2. Hydrate and validate saved setup and progress before routing
3. If new, show the introduction, then journey selection; skipping the introduction still requires setup
4. Complete setup with Continue to learning, then open Home
5. User chooses Study, Practice, or Progress
6. Practice results are saved and displayed in the progress dashboard
7. Returning users skip onboarding and continue with saved app state

This flow is implemented in:
- [app/index.tsx](app/index.tsx)
- [app/(onboarding)/index.tsx](app/(onboarding)/index.tsx)
- [app/(tabs)/home.tsx](app/(tabs)/home.tsx)
- [app/test/results.tsx](app/test/results.tsx)

---

## Tech stack

### Frontend
- React Native
- Expo SDK 58 (React Native 0.88 and React 19.3)
- Expo Router for file-based navigation
- React Native Safe Area Context

### State management
- Zustand
- persisted via Zustand middleware

### Storage
- AsyncStorage on native
- localStorage on web

### UI
- custom reusable components under [components](components)
- card, button, screen, text field, and progress UI primitives

### Data layer
- static JSON data files under [data](data)
- questions and sign metadata are maintained in JSON; road-rule lessons are authored in TypeScript

---

## Project structure

```text
K53-101/
├── app/                       # Expo Router screens and layouts
│   ├── (onboarding)/
│   ├── (tabs)/
│   ├── study/
│   ├── test/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── learners-guide.tsx
│   ├── motorcycle.tsx
│   ├── resources.tsx
│   └── +not-found.tsx
├── components/               # Reusable UI and feature components
│   ├── study/
│   └── ui/
├── constants/                # Theme and colors
├── data/                     # Content and question data files
│   ├── categories.json
│   ├── learnerGuide.json
│   ├── motorcycleModules.json
│   ├── questions.json
│   ├── resources.json
│   ├── signs.json
│   ├── topicMap.json
│   └── Rules of the road.md
├── docs/                     # Product documents, manuals, and planning notes
│   ├── IMPLEMENTATION_PLAN.md
│   ├── USER_JOURNEY_AND_APP_FLOW.md
│   ├── prd.md
│   └── Downloads/
├── store/                    # Zustand store
│   └── useAppStore.ts
├── utils/                    # shared logic and persistence helpers
│   ├── storage.ts
│   ├── testEngine.ts
│   └── ...
├── assets/                   # app images and fonts
├── app.json
├── expo-env.d.ts
├── package.json
├── tsconfig.json
├── AGENTS.md
├── CLAUDE.md
├── LICENSE
└── README.md
```

---

## State model

The app state is centralized in [store/useAppStore.ts](store/useAppStore.ts).

It manages:
- onboarding completion
- selected vehicle type
- current active test
- test history
- gamification values such as XP, streak, and badges

The store uses persistence so the user’s learning progress is retained between app launches.

Key state responsibilities:
- `startTest()` creates a test instance and question set
- `answerQuestion()` records answers
- `submitTest()` calculates score, weak areas, and XP
- `completeDailyCheckIn()` rewards streak progress

---

## Content and question model

The question data format is defined by the `Question` type in [types/models.ts](types/models.ts). Each question includes:
- id
- category
- question text
- answer options
- correct answer index
- explanation
- optional sign illustration ID

The published pool combines [data/questions.json](data/questions.json) and [data/signQuestions.json](data/signQuestions.json), then filters/shuffles in [utils/testEngine.ts](utils/testEngine.ts). New editorial eligibility and generic examination-media contracts are accepted direction, not implemented fields; see [Assessment engine](docs/EXAM_ENGINE.md).

The category structure is defined in [data/categories.json](data/categories.json), and the app uses category-based filtering for practice screens.

---

## Key screens and flows

### Home
[app/(tabs)/home.tsx](app/(tabs)/home.tsx)
- central dashboard
- mission board
- level + XP
- recent test snapshots
- quick navigation to the main app features

### Study
[app/(tabs)/study.tsx](app/(tabs)/study.tsx)
- vehicle focus, recommended next topic and an ordered learning path
- practice scores and separate counts of lessons and introductory review notes
- 18 searchable road-rules lessons across six chapters, with everyday scenarios, vehicle notes and official source links
- 956 bundled sign illustrations with family and group filters, search, detail pages and links between signs and road-rule lessons
- official resources and licence guidance, with rider modules promoted for motorcycle learners

### Practice
[app/(tabs)/practice.tsx](app/(tabs)/practice.tsx)
- choose test category
- set number of questions
- choose vehicle class
- start a quiz session

### Test runner
[app/test/[id].tsx](app/test/[id].tsx)
- quiz timer
- answer selection
- explanation reveal
- next/prev navigation
- submit logic

### Results
[app/test/results.tsx](app/test/results.tsx)
- score summary
- correct vs wrong count
- weak areas
- study/retry/home actions

### Learning resources
- [app/learners-guide.tsx](app/learners-guide.tsx)
- [app/resources.tsx](app/resources.tsx)
- [app/motorcycle.tsx](app/motorcycle.tsx)

---

## Documentation included in the project

Use the shared documents for the current baseline and approved task:

- [Project context](docs/PROJECT_CONTEXT.md) — verified functionality, inventory and collaboration
- [Architecture](docs/ARCHITECTURE.md) — implemented routes, state, persistence and asset flow
- [Roadmap](docs/ROADMAP.md) — task status and proposed Milestone 2 remediation
- [Handover](docs/HANDOVER.md) — latest branch/checkpoint, changes, evidence and approval boundary
- [Decisions](docs/DECISIONS.md) — accepted product direction and open implementation choices
- [Assessment engine](docs/EXAM_ENGINE.md) — current practice and proposed demo/mock contracts
- [User journeys](docs/USER_JOURNEY_AND_APP_FLOW.md) — current navigation and manual checks
- [Historical PRD](docs/prd.md) — retained earlier proposals, with superseded assumptions identified
- [Implementation-plan pointer](docs/IMPLEMENTATION_PLAN.md) — links to the canonical roadmap
- [docs/ROAD_RULES_CONTENT.md](docs/ROAD_RULES_CONTENT.md) — lesson sources, corrections, coverage and content review notes
- [docs/SIGN_LIBRARY_CONTENT.md](docs/SIGN_LIBRARY_CONTENT.md) — source-archive selection, image provenance, illustrated practice and remaining review
- [docs/Downloads](docs/Downloads) — manual and K53-related learning resources

These files are useful for understanding the intended app direction and the broader content strategy.

---

## App behavior and current implementation status

The app is a strong MVP and works as a practical learner-prep tool, but it is still evolving. Current strengths include:
- clear onboarding flow
- accessible dashboard UI
- category-based study and practice
- persistent progress tracking
- nicely structured data files

Current gaps include:
- some screens are still static or informational rather than deeply interactive
- motorcycle modules support reading and saved completion; practical instruction and deeper material still need development
- the test engine is functional but not yet a sophisticated adaptive simulator
- content depth is still limited compared to the broader K53 product vision

In other words, the app is already usable and product-shaped, but it is not yet a full-scale exam-prep platform.

---

## Getting started

### Prerequisites
- Node.js 24 LTS
- npm (the Expo CLI is supplied by the project)
- Android/iOS emulator or a device for testing

### Install dependencies

```bash
npm ci --no-audit --no-fund
```

### Run the app

```bash
npm start
```

Or directly:

```bash
npx expo start
```

Then launch in:
- Android emulator: `npm run android`
- iOS simulator: `npm run ios`
- web preview: `npm run web`

---

## Useful scripts

Use the scripts in [package.json](package.json) to verify changes and generate release JavaScript artifacts:

```sh
npm run validate
npm run doctor
npm run audit:dependencies
npm run export:web
npm run export:native
```

---

## Design intent

The project’s design intent is simple but effective:
- make K53 preparation more approachable
- replace dry theory with a guided, quiz-based learning loop
- provide immediate feedback so learners understand why an answer was correct or incorrect
- maintain user motivation with XP, streaks, and achievement-like milestones

This is a good fit for a mobile app, especially for short study sessions and repeated revision.

---

## Future roadmap ideas

The following are longer-term proposals. Current authorisation and the next engineering tasks are tracked in [Roadmap](docs/ROADMAP.md):

1. Add more detailed topic-level mastery and weak-area reporting.
2. Expand the official learner-licence journey pages.
3. Improve test realism with adaptive question sequencing.
4. Create more complete motorcycle learning modules.
5. Add deeper learning material and chapter-level explanations.
6. Expand the existing regression suites as verified content and features are added.

---

## License

This project is licensed under the terms described in [LICENSE](LICENSE).

---

## Conclusion

K53 RSA App is a well-structured and purpose-driven Expo app for learner-driver preparation. It combines study, practice, and progress tracking into a single mobile experience and sits at a good MVP maturity level.

The project has a clear educational purpose, a sensible architecture, and strong potential for future expansion into a richer K53 preparation platform.


## Production hardening

See [Production readiness](docs/PRODUCTION_READINESS.md) for the implemented reliability improvements, verification commands, hosting and build instructions, and the remaining content/device/signing release gates. The bank currently contains 92 questions. Every supplied sign record has an editorial disposition in data/signReview.json; seven entries are withheld. The separate SNA questions still need review.

```sh
npm ci --no-audit --no-fund
npm run validate
npm run doctor
npm run audit:dependencies
npm run export:web
npm run export:native
```
