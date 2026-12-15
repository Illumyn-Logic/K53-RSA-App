import { StyleSheet, Text, View } from 'react-native';
import { AppIcon, type K53IconName } from '@/components/ui/AppIcon';
import { theme } from '@/constants/theme';

type BadgeStatus = 'earned' | 'locked' | 'proposed' | 'unavailable';

const concepts: { icon: K53IconName; label: string; storedId?: string; status: BadgeStatus; detail: string }[] = [
  { icon: 'first-steps', label: 'First Steps', status: 'proposed', detail: 'Proposed future achievement' },
  { icon: 'sign-scholar', label: 'Sign Scholar', status: 'proposed', detail: 'Proposed future achievement' },
  { icon: 'rules-scholar', label: 'Rules Scholar', status: 'proposed', detail: 'Proposed future achievement' },
  { icon: 'controls-scholar', label: 'Controls Scholar', status: 'proposed', detail: 'Proposed future achievement' },
  { icon: 'daily-practice', label: 'Daily Practice', storedId: 'Streak 3', status: 'locked', detail: 'Three-day streak award; historical check-ins retained' },
  { icon: 'consistent-learner', label: 'Consistent Learner', storedId: 'Road Legend', status: 'locked', detail: 'Seven-day streak award; historical check-ins retained' },
  { icon: 'mock-completed', label: 'Mock Completed', status: 'unavailable', detail: 'Unavailable until mock examinations launch' },
  { icon: 'mock-pass', label: 'Mock Passed', status: 'unavailable', detail: 'Unavailable until reviewed mock scoring launches' },
  { icon: 'motorcycle-knowledge', label: 'Motorcycle Knowledge', status: 'proposed', detail: 'Proposed future achievement' },
  { icon: 'light-vehicle-knowledge', label: 'Light Vehicle Knowledge', status: 'proposed', detail: 'Proposed future achievement' },
  { icon: 'heavy-vehicle-knowledge', label: 'Heavy Vehicle Knowledge', status: 'proposed', detail: 'Proposed future achievement' },
  { icon: 'road-ready', label: 'Road Ready', status: 'proposed', detail: 'Proposed only; never a licence or competence certification' },
];

export function BadgeGallery({ earned }: { earned: string[] }) {
  return <View style={styles.grid}>
    {concepts.map((badge) => {
      const awarded = !!badge.storedId && earned.includes(badge.storedId);
      const status = awarded ? 'Earned' : badge.status === 'locked' ? 'Locked' : badge.status === 'unavailable' ? 'Unavailable' : 'Proposed';
      const statusDetail = awarded ? `Earned · ${badge.storedId}` : badge.status === 'locked' ? `Locked · ${badge.detail}` : `${status} · ${badge.detail}`;
      return <View key={badge.icon} style={styles.badge} accessible accessibilityLabel={`${badge.label}. ${status}${awarded ? ': ' + badge.storedId : ''}. ${badge.detail}`}>
        <AppIcon name={badge.icon} size={52} muted={!awarded} />
        <Text style={styles.label}>{badge.label}</Text>
        <Text style={styles.detail}>{statusDetail}</Text>
      </View>;
    })}
    {earned.filter((id) => !concepts.some((badge) => badge.storedId === id)).map((id) => <Text key={id} style={styles.label}>Earned · {id}</Text>)}
  </View>;
}
const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  badge: { flexGrow: 1, flexBasis: 180, padding: 16, gap: 8, borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.md, backgroundColor: theme.colors.card },
  label: { fontSize: 15, fontWeight: '600', color: theme.colors.text },
  detail: { fontSize: 13, lineHeight: 20, color: theme.colors.muted },
});
