import { Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { VehicleSelector } from '@/components/VehicleSelector';
import { BadgeGallery } from '@/components/BadgeGallery';
import { useAppStore } from '@/store/useAppStore';
import { theme } from '@/constants/theme';
import { getLearnerRoute } from '@/utils/learningPath';

export default function ProfileScreen() {
  const router = useRouter();
  const vehicle = useAppStore((state) => state.selectedVehicleType);
  const setVehicle = useAppStore((state) => state.setVehicleType);
  const badges = useAppStore((state) => state.gamification.badges);
  const route = getLearnerRoute(vehicle);
  return <Screen scroll edges={['top', 'left', 'right']}>
    <Text accessibilityRole="header" style={styles.title}>Profile</Text>
    <Text style={styles.body}>Your preferences and progress stay on this device. No account is required.</Text>
    <Card>
      <SectionHeading title="Primary learning objective" icon="vehicle-classes" />
      <Text style={styles.body}>Choose the vehicle class to personalise recommendations. Every class remains available to browse.</Text>
      <VehicleSelector label="Primary vehicle preference" value={vehicle} onChange={setVehicle} />
      <Text style={styles.routeSummary}>{route.label} · Learner {route.learnerCode}</Text>
      <Text style={styles.body}>Learner Codes 1, 2 and 3 describe learner categories. Driving licence codes depend on the specific vehicle; heavy vehicles are not limited to Code 10.</Text>
    </Card>
    <SectionHeading title="Achievements and badge collection" icon="badges" />
    <Text style={styles.body}>Earned badges retain their original names and meanings, including historical check-in awards. Proposed artwork is shown for preview only.</Text>
    <BadgeGallery earned={badges} />
    <Button title="Learning resources" variant="outline" onPress={() => router.push('/resources')} />
    <Button title="Learner’s licence guide" variant="outline" onPress={() => router.push('/learners-guide')} />
    <Button title="Privacy and app information" variant="outline" onPress={() => router.push('/about')} />
    <Text style={styles.body}>Manage saved results and the confirmed learning-progress reset in Progress. Your vehicle preference is preserved when progress is reset.</Text>
    <Button title="Manage learning progress" variant="outline" onPress={() => router.push('/(tabs)/progress')} />
  </Screen>;
}
const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text },
  body: { fontSize: 15, lineHeight: 23, color: theme.colors.muted },
  routeSummary: { fontSize: 15, lineHeight: 22, fontWeight: '700', color: theme.colors.primary, marginBottom: 8 },
});
