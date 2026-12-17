# Educational engagement and rewards

Examination boundary updated **17 December 2026** (ADR-021): demo/mock start, answers, submission and replay earn **zero** XP, stars, daily questions, streak or badge credit. Their separate state never alters Quick Play awards/performance; the rules below remain unchanged.

**Authority:** current reward policy. **Reviewed:** 16 December 2026, `v1/dev` HEAD `8980ac8` plus local changes. **Status:** owner-approved continuous-learning policy implemented locally; validation in [HANDOVER](HANDOVER.md). ADR-020 supersedes ADR-019's timer/reward/performance deferrals. The wider economy remains provisional.

## Purpose and distinctions

Quick Play supports continuous road learning and refreshers for learners and existing drivers. Guided progression levels, accumulated XP, Home's derived XP level (`floor(xp / 250) + 1`), performance stars, achievement badges and daily streaks are distinct. No separate spendable points, shop, purchases, lives, XP deductions, leaderboard or forced check-in is implemented. Scores are educational, not official examination pass rules or certification.

## Completion XP and timing

[practiceRewards.ts](../utils/practiceRewards.ts) owns named configurable constants; the [store](../store/useAppStore.ts) applies them atomically at submission.

| Activity | XP and progression |
| --- | --- |
| New guided first full submission | `5 × question count + 5 × correct answers`; next level unlocks regardless of score |
| Empty/partial submission or abandonment | 0 completion XP, no unlock, no stars/daily credit; submitted partial results remain reviewable |
| Completed-level replay, including a later day | 0 completion/accuracy XP and 0 daily credit; personal best and correction records may improve |
| Free topic practice from Learn | Existing 30 XP below / 60 XP at the 80% practice target for a fully answered submission; no daily credit or guided advancement |
| Historical timed guided attempt without the new reward policy | Original 30/60 completion policy on its first full completion; deadline preserved; replay remains 0 |
| Daily target | Separate +25 XP, once per eligible local submission day |
| Driver Preview / examination demonstration / mock examination | No XP, progression or examination-history effect |

Examples: 1/1 correct = 10 XP; 1/2 = 15; 2/3 = 25; 3/5 = 40; 5/5 = 50; 8/10 = 90. Both completion and accuracy components are paid once per stable level ID. Replays cannot earn retroactive accuracy XP. A changed content version cannot repay an already completed ID.

New curated guided attempts persist `guidedRewardPolicy: guided-performance-v1` and `expiresAt: null`; they have no countdown or automatic expiry. Free topic practice, archived random replays and already-saved timed attempts retain their exact 30-minute deadlines. Late answers are rejected for timed attempts; a fully answered historical timed attempt can still finalize later under its original completion policy. No background finalization worker is added. Existing XP, awards and historical results are never recalculated or reduced.

## Personal best, stars and corrections

A fully answered curated guided submission earns 1 performance star below 60%, 2 at 60–79%, or 3 at 80–100%. Stars do not gate advancement. The persisted best score determines best stars; a lower replay does not reduce them. Partial submissions receive no stars or performance completion count. Archived random reviews remain historical records, without curated performance stars or new daily credit.

[quickPlayPerformance.ts](../utils/quickPlayPerformance.ts) maintains a per-level/version record: first/latest/best full result snapshots, distinct completed-attempt IDs, recorded completion count, latest question answers/correctness and the first incorrect-answer snapshot. A later correct answer preserves the original mistake. Ordinary history retains the latest 100 results; performance summaries and first-mistake snapshots survive history clearing/eviction until confirmed progress reset. This is not unlimited full attempt-history retention or a mastery measure.

Existing complete guided snapshots can seed performance records from retained history without awarding XP or inferring new level completions. `historyBasis` distinguishes retained-history evidence from tracking started now; missing older attempts are never invented. Replays retain the same fixed level questions/objective. Original level IDs/versions are immutable; material changes require a reviewed identity/version strategy.

## Daily first-completion activity

The owner explicitly approved **five questions accumulated only across first-time guided completions**. For example, levels of 1 + 2 + 3 questions produce six qualifying questions and one 25 XP bonus. Every selected question must be answered and submitted; correctness is not required. Each stable level contributes once on its first-completion local day.

`dailyLearningActivity` stores the local date, credited level IDs and actual question total. Submission updates completion IDs, performance, daily credit and rewards together. Same-day duplicates, replays on any day, free practice, partial/abandoned attempts and opening the app contribute nothing. Hydration does not rebuild daily credit from old history. Normalization checks credited IDs against saved completion/performance evidence and derives their count rather than trusting a malformed total.

A previous same-day reward blocks another bonus, including legacy tap rewards. Backdated activity cannot issue another bonus. Consecutive rewarded calendar days increase the streak; a gap resets the next qualifying streak to one. Existing `Streak 3` and `Road Legend` badges remain at three/seven rewarded days, preserving historical awards. Home/Progress show zero active streak after a gap without deleting stored history.

Home's daily action now opens the curated path; the earlier `daily=1` link no longer creates a random daily set. Topic practice remains open from Learn. With only five available levels, first-completion daily eligibility is finite; after catalogue completion the app states that reviewed additions are needed for further daily credit. Replay/learning remains open, with no penalty or promise of endlessly renewable daily rewards.

## Persistence, duplication and reset

Storage remains `k53-app-store`, version 2, with additive examination fields and explicit normalization of additive fields and nullable guided deadlines. Valid older numeric deadlines, stable question IDs, saved answers, legacy random review IDs, XP, badges, streaks and vehicle preferences survive. New untimed saves require the new policy and a valid level snapshot; arbitrary untimed free attempts are rejected. Older binaries are not guaranteed to retain new fields/untimed attempts on downgrade.

Retained-result checks and the guided completed-attempt ledger prevent duplicate/stale/restored submissions from repeating awards or performance counts, including after ordinary history clearing. Unknown saved level versions retain valid snapshots but cannot turn into free-practice completion XP or new curated achievements. Completion IDs have no former 100-entry cap and retain unavailable/future stable IDs. Confirmed reset clears learning/reward/performance/daily data while preserving setup/profile/vehicle; storage failures remain visible.

Motorcycle reading modules retain their existing once-only authored rewards. New insight-only activity/rewards, new badge conditions, mock reward policy and any future separate points purpose require separate decisions.

## Achievement registry: artwork versus eligibility

Artwork IDs below resolve through the [kit registry](../assets/K53-RSA-Icon-Kit/iconAssets.ts); they do not invent new persisted award IDs. [BadgeGallery](../components/BadgeGallery.tsx) uses these display names and explicit status labels.

The gallery groups earned achievements first, implemented available-to-earn awards second, and ten upcoming concepts behind an explicit show/hide button. Individual badges retain earned/locked/proposed/unavailable text and accessibility states. Only earned awards use full-colour earned styling. Mock concepts remain unavailable and proposed concepts do not imply an award rule.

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

A future approved registry should define stable award ID, display name, description, asset, eligibility, availability and related activity, with an award date/activity reference when the schema supports them. Those fields are not current persisted data. Do not manufacture dates or criteria for old awards. Proposed review framework: knowledge awards need objective coverage and reviewed evidence; mock awards need eligible finalized mock results/configuration; class awards need reviewed class-specific coverage. Keep Road Ready non-certifying and withheld until its meaning and evidence are approved. No permanent question/score thresholds or new award IDs are assigned by this proposal.

## Integrity, evidence and open decisions

Examination demonstration and Driver Preview must never award XP/mastery, alter examination history or consume unfinished practice. Mock rewards remain unresolved and statistics must stay separate. New engine modes must not inherit current practice rewards accidentally.

The 15 December implementation run passed 108 tests across 12 suites, with 100% daily-helper coverage, including insufficient/partial/abandoned activity, repeated/restored submissions, historical dates/badges, hydration and calendar transitions. Browser submission/reload also confirmed 55 XP for a synthetic below-target qualifying attempt. A fully answered late-expiry finalization is described from code inspection, not claimed as a separately exercised browser scenario. See [readiness](PRODUCTION_READINESS.md) and [handover](HANDOVER.md) for dated limits.

Open decisions: final economy/point purpose, new achievement evidence and thresholds, mock rewards, and insight-only activity/rewards. The owner approved untimed new guided attempts, the 5+5 formula, personal best/stars and first-completion-only daily accumulation on 16 December; cross-day replay credit was rejected. The dated validation paragraph above describes its original policy, not current behavior.
