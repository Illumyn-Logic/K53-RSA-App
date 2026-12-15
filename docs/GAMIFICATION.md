# Educational engagement and rewards

**Purpose:** authoritative current reward rules, integrity boundaries and unresolved economy. **Reviewed:** 15 December 2026. **Baseline:** `v1/dev` HEAD `2aa9f16` plus local UI/UX implementation. **Status:** current activity-based daily behaviour is implemented/tested locally; the long-term economy remains open. Related: ADR-013/014 in [decisions](DECISIONS.md), [PRD](prd.md), [assessment engine](EXAM_ENGINE.md).

## Objectives and actual state

Encourage consistent participation, revision and learning without replacing educational evidence with game mechanics. XP, reading completion and badges are not official pass results, practical assessment or competence certification.

[GamificationState](../types/models.ts) contains `xp`, `streak`, `badges: string[]` and `lastActiveDate: string | null`. Module IDs are stored separately in `completedModules`. There is no persistent level, per-award date, award/activity relation or typed future-achievement registry. Home derives level as `floor(xp / 250) + 1`, in-level XP as `xp % 250` and the next-level distance as `250 - xp % 250`.

## Practice and module rewards

[submitTest()](../store/useAppStore.ts) awards **60 XP** at/above the 80% practice goal and **30 XP** below it, once per submitted attempt. This existing practice-submission reward is separate from daily eligibility: a short or partially answered submission can still receive normal practice XP. Abandonment creates no result or reward. Practice history is capped at 100; lifetime XP is retained until a confirmed reset.

[completeModule(id)](../store/useAppStore.ts) validates an existing authored motorcycle module and rewards each ID once. The UI action is “Mark as read”; it is not a verified practical completion.

| Existing module ID | XP |
| --- | --- |
| `pretrip` | 100 |
| `starting` | 120 |
| `lane-change` | 140 |
| `turning-left` | 150 |
| `turning-right` | 150 |
| `traffic-signals` | 130 |
| `emergency-stop` | 180 |

Values come from [motorcycleModules.json](../data/motorcycleModules.json). Do not delete authored learning modules while cleaning dependencies.

## Daily Quick Play: implemented defaults, provisional economy

[dailyActivity.ts](../utils/dailyActivity.ts) owns named starting defaults: **`DAILY_MIN_ANSWERS = 5`** and **`DAILY_BONUS_XP = 25`**. They are implemented configuration constants, not permanently approved product values. The new documentation brief's “proposed daily Quick Play” describes a policy already implemented locally under the preceding UI/UX assignment; no second reward mechanism is proposed here.

1. Home opens mixed Quick Play configured for five questions; any qualifying Quick Play category/mixed set can satisfy the daily activity.
2. The set must have at least five selected questions, **every selected question answered**, and be submitted. Five answers in a six-question incomplete submission do not qualify. Correctness is not required for activity credit.
3. The first qualifying submission on a new local calendar day adds 25 XP alongside normal practice XP: 55 or 85 total. Further same-day sets keep normal practice XP only.
4. [localDateKey / calendarDayDifference](../utils/dates.ts) compare calendar dates, not rolling 24-hour intervals. The submission day is used, including an attempt started the previous day. Dates at/before the previous reward cannot receive another daily bonus.
5. Consecutive rewarded days increment the stored streak; a gap resets the next qualifying streak to one. Home/Progress display zero active days when the last rewarded day is older than yesterday, without deleting the historical stored counter immediately.
6. Existing streak thresholds award stored `Streak 3` at three days and `Road Legend` at seven, once each. Historical awards remain valid after gaps.

Opening the app, pressing the setup button, revealing a lesson or reading without submission grants no daily reward. Short/partial sets, saved-but-unsubmitted attempts and abandonment grant none. Rules/controls sets remain available even though their current small pools cannot reach five; setup explicitly explains that limitation.

## Expiry, duplication and restoration

The runner retains the absolute 30-minute deadline, rejects late answers and finalizes on focused/foreground expiry or when an expired attempt is reopened. There is no background finalization worker. **The current daily helper has no additional submission-before-expiry test:** a fully answered qualifying attempt may earn the bonus when finalized after expiry, on that submission's local day. An expired incomplete attempt does not qualify. Whether to require same-day answering or stricter completion timing is an unresolved product decision, not behaviour to silently change in documentation.

Submission updates result history, active clearing and rewards in one Zustand update. No active/stale attempt can submit another active attempt; repeated submissions return the retained result without new reward. A restored active ID already in retained history is cleared without another reward. Daily date guards prevent a second bonus even across repeat activities. This is local integrity logic, not server-attested or cryptographic progress validation.

Persistence stays at storage version 1; no fields were added for this feature. [normalizeSavedState](../utils/persistedState.ts) preserves valid historical XP, badge strings, streak/date, saved attempts and snapshots. Hydration does not replay history. A same-day historical tap check-in still blocks another daily bonus; a valid old unfinished attempt can qualify when completed/submitted under the new rule. No historical reward is retroactively converted into a new assessment record.

Confirmed reset clears learning records/rewards/modules while preserving onboarding/profile/primary vehicle. Storage reset failures are reported; see [architecture](ARCHITECTURE.md). Device-clock policy beyond current no-backdated-bonus protection remains a review item.

## Achievement registry: artwork versus eligibility

Artwork IDs below resolve through the [kit registry](../assets/K53-RSA-Icon-Kit/iconAssets.ts); they do not invent new persisted award IDs. [BadgeGallery](../components/BadgeGallery.tsx) uses these display names and explicit status labels.

Presentation distinguishes four states: earned, locked, proposed and unavailable. Mock badge concepts use unavailable until reviewed mock modes exist. Proposed concepts do not imply an award rule.

| Concept | Artwork ID | Persisted award / eligibility | Availability |
| --- | --- | --- | --- |
| First Steps | `first-steps` | No award ID/rule defined | Proposed future |
| Sign Scholar | `sign-scholar` | No award ID/rule defined | Proposed future |
| Rules Scholar | `rules-scholar` | No award ID/rule defined | Proposed future |
| Controls Scholar | `controls-scholar` | No award ID/rule defined | Proposed future |
| Daily Practice | `daily-practice` | Existing `Streak 3`, three rewarded consecutive days; historical check-ins retained | Earned if ID present, otherwise locked |
| Consistent Learner | `consistent-learner` | Existing `Road Legend`, seven rewarded consecutive days; historical check-ins retained | Earned if ID present, otherwise locked |
| Mock Completed | `mock-completed` | No award ID/rule defined | Unavailable until reviewed mock implementation |
| Mock Passed | `mock-pass` | No award ID/rule defined | Unavailable until reviewed mock scoring |
| Motorcycle Knowledge | `motorcycle-knowledge` | No award ID/rule defined | Proposed future |
| Light Vehicle Knowledge | `light-vehicle-knowledge` | No award ID/rule defined | Proposed future |
| Heavy Vehicle Knowledge | `heavy-vehicle-knowledge` | No award ID/rule defined | Proposed future |
| Road Ready | `road-ready` | No award ID/rule defined; no competence/certification meaning approved | Proposed future |

The two art mappings preserve original stored names and meanings; unknown existing badge strings remain visible. Do not infer an award from module counts, percentages or the existence of artwork.

A future approved registry should define stable award ID, display name, description, asset, eligibility, availability and related activity, with an award date/activity reference when the schema supports them. Those fields are not current persisted data. Do not manufacture dates or criteria for old awards.

## Integrity, evidence and open decisions

Examination demonstration and Driver Preview must never award XP/mastery, alter examination history or consume unfinished practice. Mock rewards remain unresolved and statistics must stay separate. New engine modes must not inherit current practice rewards accidentally.

The 15 December implementation run passed 108 tests across 12 suites, with 100% daily-helper coverage, including insufficient/partial/abandoned activity, repeated/restored submissions, historical dates/badges, hydration and calendar transitions. Browser submission/reload also confirmed 55 XP for a synthetic below-target qualifying attempt. A fully answered late-expiry finalization is described from code inspection, not claimed as a separately exercised browser scenario. See [readiness](PRODUCTION_READINESS.md) and [handover](HANDOVER.md) for dated limits.

Open decisions: final XP/level/streak economy, configurable values exposed to users or retained in code, timing/date qualification, future achievement thresholds and identity, evidence needed for knowledge badges, mock reward policy and compatible award metadata. No new thresholds or backend are approved by this document.
