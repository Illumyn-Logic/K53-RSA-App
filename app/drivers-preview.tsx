import { useState } from 'react';
import { Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import type { VehicleType } from '@/types/models';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { VehicleSelector } from '@/components/VehicleSelector';
import { getLearnerRoute } from '@/utils/learningPath';
import { theme } from '@/constants/theme';

export default function DriversPreviewScreen() {
  const router = useRouter();
  // Preview selections are deliberately local: no learner profile, rewards or progress writes.
  const [vehicle, setVehicle] = useState<VehicleType | null>(null);
  return <Screen scroll>
    <Button title="Back to Home" variant="outline" onPress={() => router.dismissTo('/(tabs)/home')} />
    <Text accessibilityRole="header" style={styles.title}>Driver Preview</Text>
    <Text style={styles.body}>Demonstration only · Full driver learning is coming soon. This is a preview of the planned experience, not practical instruction or an official K53 procedure.</Text>
    <SectionHeading title="Select a vehicle class" icon="vehicle-classes" />
    <VehicleSelector value={vehicle} onChange={setVehicle} />
    {!vehicle ? <Text style={styles.body}>Choose a class to explore relevant module previews.</Text> : <>
      <Text accessibilityRole="header" style={styles.heading}>{getLearnerRoute(vehicle).label} · Module previews</Text>
      <Card>
        <SectionHeading title="Pre-trip inspection" icon="pre-trip-inspection" />
        <Text style={styles.body}>{vehicle === 'code1' ? 'Motorcycle walk-around and rider controls' : 'Exterior walk-around and interior controls'}: proposed areas for a future guided inspection module.</Text>
        <Text style={styles.body}>Objective preview: recognise areas to discuss with an instructor. Tip: use reviewed, class-specific guidance when it becomes available.</Text>
      </Card>
      {vehicle !== 'code1' && <Card>
        <SectionHeading title="Alley docking" icon="alley-docking" />
        <Text style={styles.body}>Planned manoeuvre overview for applicable vehicle configurations. Layout and assessment requirements await class-specific verification.</Text>
      </Card>}
      {vehicle === 'code8' && <Card>
        <SectionHeading title="Parallel parking" icon="parallel-parking" />
        <Text style={styles.body}>Planned light-vehicle manoeuvre preview. No step-by-step procedure or official scoring is provided here.</Text>
      </Card>}
      <Card>
        <SectionHeading title="Road test learning" icon="road-test" />
        <Text style={styles.body}>Planned learning areas: observation, communication and vehicle control. A future instructor-reviewed module will explain common errors and class-specific expectations.</Text>
      </Card>
      <Card>
        <SectionHeading title="Sample report — illustrative only" icon="report" />
        <Text style={styles.body}>Module completion: sample placeholder; no activity recorded.</Text>
        <Text style={styles.body}>Areas assessed: example observation and control categories; no score.</Text>
        <Text style={styles.body}>Areas for improvement: example discussion points only.</Text>
        <Text style={styles.body}>Instructor feedback: no instructor assessment has taken place.</Text>
        <Text style={styles.body}>Recommended next step: discuss your learning needs with a qualified instructor.</Text>
      </Card>
      <Text style={styles.body}>More modules are planned, including class-specific turning, reversing and hill-start material where applicable. This preview awards no XP, badges or completion and makes no readiness or pass claim.</Text>
    </>}
  </Screen>;
}
const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700', color: theme.colors.text },
  heading: { fontSize: 21, fontWeight: '600', color: theme.colors.text },
  body: { fontSize: 15, lineHeight: 23, color: theme.colors.muted, marginBottom: 10 },
});
