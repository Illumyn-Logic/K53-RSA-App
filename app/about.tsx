import { Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import { Screen } from '@/components/ui/Screen';
import { Button } from '@/components/ui/Button';
import { ExternalLink } from '@/components/ExternalLink';

export default function AboutScreen() {
  const router = useRouter();
  return (
    <Screen scroll>
      <Text style={styles.title}>About K53 RSA</Text>
      <Text style={styles.body}>Version {Constants.expoConfig?.version ?? '1.0.0'}</Text>
      <Text style={styles.heading}>Your learning data</Text>
      <Text style={styles.body}>This version stores your vehicle preference, practice answers, results, XP and module completion on your device. It has no account, payment, advertising or analytics service. This app does not request location, contacts, camera or microphone access.</Text>
      <Text style={styles.body}>Use Reset learning progress on the Progress screen to delete your learning records. Device backups and browser storage settings may affect how long local data is retained.</Text>
      <Text style={styles.heading}>Study material</Text>
      <Text style={styles.body}>K53 is an independent study aid. The current bank contains introductory practice questions. The practice target and module completion are learning indicators, not an official test result or driving qualification.</Text>
      <Text style={styles.body}>Check current requirements, fees and test arrangements with your driving licence testing centre. External links open third-party websites, whose privacy terms apply.</Text>
      <ExternalLink href="https://www.natis.gov.za/index.php/downloads/learner-driver-manual" style={styles.link}>Official NaTIS learner driver manuals</ExternalLink>
      <ExternalLink href="https://www.gov.za/services/driving-licence/apply-learners-licence" style={styles.link}>Government learner licence information</ExternalLink>
      <Button title="Go to progress" onPress={() => router.replace('/(tabs)/progress')} />
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700' },
  heading: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 23, color: '#334155' },
  link: { fontSize: 15, color: '#1d4ed8', paddingVertical: 8 },
});
