import type { ContentEvidence, LearningInsight } from '@/types/learningContent';

// Explicit existing-publication baseline, not a claim of fresh answer/rights review.
// New IDs require separate review evidence before a level may select them.
export const legacyQuickPlayQuestionIds: readonly string[] = [
  'q001', 'q002', 'q003', 'q004', 'q005', 'q006', 'q007', 'q008',
];

export const quickPlayQuestionReviews: Readonly<Record<string, {
  signature: string;
  evidence: ContentEvidence;
}>> = {};

// Pin the inherited wording/answers too: editing an old ID must not inherit eligibility.
export const legacyQuickPlayQuestionSignatures: Readonly<Record<string, string>> = {
  "q001": "[\"q001\",\"road_rules\",\"What does a red traffic light mean?\",[\"Stop\",\"Go\",\"Slow down\",\"Prepare to stop\"],0,\"A red traffic light means you must stop completely.\",null]",
  "q002": "[\"q002\",\"road_rules\",\"What is the general speed limit on a public road within an urban area, unless a sign indicates otherwise?\",[\"30 km/h\",\"40 km/h\",\"50 km/h\",\"60 km/h\"],3,\"The general urban speed limit is 60 km/h unless a road sign specifies another limit. Always obey the posted limit.\",null]",
  "q003": "[\"q003\",\"road_rules\",\"When should you keep at least a 2-second following distance?\",[\"Only in rain\",\"For light motor vehicles and motorcycles in normal conditions\",\"Only at night\",\"Only on freeways\"],1,\"A safe following distance is essential and should be increased in poor conditions.\",null]",
  "q004": "[\"q004\",\"road_signs\",\"What does a circular red sign with a white horizontal bar indicate?\",[\"No entry\",\"Stop\",\"Speed limit\",\"No parking\"],0,\"A red circle with a white horizontal bar means 'No entry'.\",null]",
  "q005": "[\"q005\",\"road_signs\",\"What does a triangular red-bordered sign usually indicate?\",[\"Compulsory instruction\",\"Warning\",\"Information\",\"Parking zone\"],1,\"Triangular red-bordered signs are warning signs.\",null]",
  "q006": "[\"q006\",\"road_signs\",\"What should you do when you see a stop sign?\",[\"Slow down and continue\",\"Stop behind the line if there is one\",\"Only stop if another car is coming\",\"Ignore it if the road is clear\"],1,\"A stop sign requires a complete stop behind the stop line unless otherwise directed by a traffic officer.\",null]",
  "q007": "[\"q007\",\"vehicle_controls\",\"When should you check your rear-view mirror?\",[\"Only before braking\",\"Only when changing lanes\",\"Regularly and before any maneuver\",\"Never during turns\"],2,\"You should scan mirrors regularly and always before changing speed or direction.\",null]",
  "q008": "[\"q008\",\"vehicle_controls\",\"When must you use your direction indicators?\",[\"Only at night\",\"Only on freeways\",\"When turning left or right and when changing lanes\",\"Only when another vehicle is behind you\"],2,\"Indicators must be used whenever you change direction or lane.\",null]"
};

// No insight has yet completed editorial, source-currency and reuse review.
export const learningInsights: readonly LearningInsight[] = [];
