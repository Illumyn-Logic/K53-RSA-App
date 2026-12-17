# Design system

Paper preparation refinement, **17 December 2026**: each available paper offers a clearly optional demonstration alongside Start, with question count, duration and provisional notice. Demonstration completion returns to that paper's Start/Resume action; exit returns to preparation. Saved deadlines continue during demo and are labelled accordingly. Use the existing components, no game presentation or additional dependency.

Examination presentation added **17 December 2026**: existing Screen/Card/Button/VehicleSelector/QuestionCard and shared AssessmentRunner; explicit code prompt, no game rewards, provisional banner, answered/unanswered grid, editable neutral choices and submit confirmation. Ordered original illustrations have enlargement/zoom; result review pages one question at a time. Correctness/explanations are omitted from the active UI model. Signed-device/keyboard/screen-reader and crop/alt-quality review remain pending.

**Purpose:** authoritative visual/component reference. **Reviewed:** 16 December 2026. **Baseline:** `v1/dev` HEAD `8980ac8` plus pending refinements. **Status:** describes implemented styling and labelled future improvements, not complete design-system standardisation. Related: [PRD](prd.md), ADR-014/017 in [decisions](DECISIONS.md), [architecture](ARCHITECTURE.md).

## Principles

Use minimal, professional adult-learning layouts: readable text, meaningful hierarchy, consistent controls and clear states. Prioritise education over arcade mechanics. Avoid functional emojis, controller imagery, excessive gradients/shadows and invented progress. Preserve real sign illustrations; UI symbols are not road traffic teaching diagrams.

## Actual tokens

[constants/theme.ts](../constants/theme.ts) defines these current values; there is no new palette proposal in this assignment.

| Token | Value / purpose |
| --- | --- |
| `colors.primary` | `#1d4ed8` |
| `colors.secondary` | `#5856D6` |
| `colors.background`, `theme.colors.bg` | `#f5f5f5` |
| `colors.card` | `#ffffff` |
| `colors.text` | `#1c1c1e` |
| `colors.subtext`, `theme.colors.muted` | `#475569` |
| `theme.colors.primaryText` | `#ffffff` |
| `colors.border` | `#e5e5ea` |
| Success / warning / danger | `#34C759` / `#FF9500` / `#FF3B30` |
| Spacing `xs/sm/md/lg/xl/xxl` | 4 / 8 / 12 / 16 / 20 / 24 |
| Radii `sm/md/lg` | 8 / 12 / 18 |
| Typography headline / title | 28 at weight 700 / 22 at 600 |
| Typography body / caption | 16 at 400 / 14 at 400 |

The typography export and theme context exist, but screens also use direct sizes/colours. Local dark-blue headings, light-blue selection surfaces and course cards remain; they are implementation details, not additional canonical tokens. Consolidating them and defining semantic text-safe variants are proposed follow-up work. Existing semantic colours have not been certified for every foreground/background combination; do not assume they satisfy text contrast requirements.

`Card` now uses a one-pixel border and no shared shadow/elevation. Some screen-specific radii/styles remain. Proposed additions such as elevation levels, semantic text colours or a typography scale require a demonstrated design need and review, not documentation-only palette changes.

## Component system

| Pattern | Actual source and behaviour |
| --- | --- |
| Screen / safe areas | [Screen](../components/ui/Screen.tsx), [SafeAreaRoot](../components/ui/SafeAreaRoot.tsx), [web root](../components/ui/SafeAreaRoot.web.tsx): optional scroll, 16 padding, full width up to 860, centred content; default safe-area edges overridable |
| Buttons | [Button](../components/ui/Button.tsx): primary/outline, minimum 48 height, padding 14×20, radius 8, 16/600 text, disabled opacity 0.5 plus disabled semantics |
| Cards / section headers | [Card](../components/ui/Card.tsx): theme surface/border/radius, 16 padding; [SectionHeading](../components/ui/SectionHeading.tsx): decorative icon and semantic header |
| Learning-topic cards | [CategoryCard](../components/study/CategoryCard.tsx): numbered, recommended state, real practice score or untouched label; no locked state |
| Vehicle selectors | [VehicleSelector](../components/VehicleSelector.tsx): labelled radio group, checked state, wrapping options with minimum 80 height; caller decides local or persisted selection |
| Assessment setup / choices | [Practice](<../app/(tabs)/practice.tsx>) and [QuestionCard](../components/ui/QuestionCard.tsx): web pickers 48 high; labelled answer choices and locked feedback; no separate generic assessment-card schema |
| Progress / statuses | [ProgressBar](../components/ui/ProgressBar.tsx): clamped 0–1 input and percentage semantics, default height 8; scores, counts and text states accompany colour |
| Empty / unavailable states | Screen-local text and recovery actions; missing examination papers disabled with Not yet added/Review pending context; full Drivers remains Coming soon |
| Confirmations | Practice replacement, incomplete submission and progress reset use inline confirmation controls; there is no universal dialog component |
| Results | [Results](../app/test/results.tsx): summary, practice goal, weak categories and saved answer review |
| Navigation | [Tabs](<../app/(tabs)/_layout.tsx>): Learn / Practice / Home / Progress / Profile; existing route names retained, Home central |

Do not document a reusable component as existing merely because several screens share a visual pattern. Reuse the current components before adding abstractions or dependencies.

## Iconography

The supplied [kit README](../assets/K53-RSA-Icon-Kit/README.md), [manifest](../assets/K53-RSA-Icon-Kit/manifest.json) and [static registry](../assets/K53-RSA-Icon-Kit/iconAssets.ts) describe **48 UI icons and 12 badge artworks**. SVG originals use 32×32 UI / 64×64 badge view boxes; monochrome SVG variants are editorial alternatives. Transparent runtime PNGs are 192×192. The original kit is preserved; the registry imports PNGs, not SVG/preview alternatives. No SVG renderer dependency was introduced.

[AppIcon](../components/ui/AppIcon.tsx) accepts `name: K53IconName`, optional `size` (default 28), `color` tint and `muted` opacity (0.45). Icons are decorative and hidden from assistive technology; adjacent text or the enclosing action must supply a meaningful label. Tabs tint icons by active state; badges retain colour and use 52-pixel artwork. Normal UI icons generally use 24–32 logical pixels. The installed direct Ionicons import remains appropriate for generic search, close, arrows and other utilities.

The kit's source palette is asset metadata, not a replacement for app tokens. Do not tint, redraw or substitute authoritative road sign images with these category symbols. Sign artwork resolves independently through [signAssets.generated.ts](../data/signAssets.generated.ts) and the maintained catalogue.

## Badge artwork

| Concept | Registry/artwork ID |
| --- | --- |
| First Steps | `first-steps` |
| Sign Scholar | `sign-scholar` |
| Rules Scholar | `rules-scholar` |
| Controls Scholar | `controls-scholar` |
| Daily Practice | `daily-practice` |
| Consistent Learner | `consistent-learner` |
| Mock Completed | `mock-completed` |
| Mock Passed | `mock-pass` |
| Motorcycle Knowledge | `motorcycle-knowledge` |
| Light Vehicle Knowledge | `light-vehicle-knowledge` |
| Heavy Vehicle Knowledge | `heavy-vehicle-knowledge` |
| Road Ready | `road-ready` |

[BadgeGallery](../components/BadgeGallery.tsx) presents earned, locked and proposed/unavailable concepts with text labels. Artwork IDs are not necessarily persisted award IDs. **Eligibility, historical ID mappings and reward policy belong only in [GAMIFICATION](GAMIFICATION.md).** Road Ready must never imply licence certification or proven competence.

Badge presentation states are visually and accessibly distinct: earned, locked, proposed and unavailable. Mock badges are unavailable rather than proposed; proposed badges remain separate from unimplemented award eligibility.

## Accessibility and responsive behaviour

### Post-implementation refinements: 16 December 2026

Home retains the five-tab structure, daily/continuation actions and pathways, with one recent-result card instead of three, clear progress/achievement links and a direct Drivers Preview action. The unavailable full Drivers product remains described as Coming soon without a duplicate disabled Home button. Learners keeps Learn and Quick Play alongside each other. XP level is explicitly labelled to distinguish it from guided practice stages.

The Practice tab leads with five purpose-led levels: stage, objective, knowledge areas, question count, potential first-completion XP and textual locked status. Completed levels expose replay, personal best, recorded completion count and stars as explicit text (not color-only or functional emoji). New guided attempts show At your pace; historical/free timers remain visible. Home offers continuous learning to learners and drivers, with daily counts from real first completions and an honest catalogue-complete state. No generic count/category form or random daily set appears.

BadgeGallery displays earned and available-to-earn groups first; ten upcoming concepts are collapsed behind a labelled show/hide action. Individual status labels remain visible/accessibly explicit when expanded; only stored earned IDs receive earned styling. No reward or eligibility comes from opening the gallery. Future award framework belongs in GAMIFICATION.

Road-sign library keeps its virtualised grid, search, families/groups, readers and real illustrations. The title now includes signals/markings; family/group targets are at least 48 logical pixels, and previous/next reader navigation uses outline styling around the primary practice action. Remaining course-specific colours/radii are retained rather than declared fully standardised. A source scan found no functional emoji codepoints in app/component TSX; manual/native assistive review remains required.

Target clear labels, headings, radio checked states, answer/status text, keyboard activation and readable scaling without disabling font scaling to fit a layout. Standard buttons and web pickers use 48-pixel minimum targets; selectors are larger. Audit remaining bespoke controls rather than claiming universal target coverage.

Safe-area Screen layouts, wrapping cards/radios, scrollable content and the 860-pixel maximum support small screens, tablets and web. Keep fixed-height content rare and preserve native picker sizing. Colour cannot be the sole indicator of correctness, selection, badge eligibility or availability. Check contrast on actual surfaces, especially semantic colours and muted/disabled treatment.

On 15 December, browser evidence confirmed 320/390-pixel Practice without page-level horizontal overflow, 48-pixel pickers, keyboard activation of Daily Quick Play and desktop Profile rendering. This is not a full keyboard traversal, contrast audit, native font-scaling or screen-reader certification. Dated checks and physical-device gaps remain in [readiness](PRODUCTION_READINESS.md); screenshots are linked from [UI/UX report](UI_UX_IMPLEMENTATION.md).

## Correction and insight presentation

Results provide an incorrect-only toggle, saved answers/explanations, related Learn actions, replay/continue and personal-best stars. Unanswered/partial attempts do not claim completion stars. Original mistakes and latest correctness are distinguished. Existing Button/Card/Screen/SectionHeading tokens and minimum 48-pixel buttons are reused. Reviewed insight cards render only after a full level; the empty catalogue produces no placeholder or fabricated daily fact. New browser/mobile evidence and accessibility limitations belong in HANDOVER; existing screenshots are historical.
