import { Image, StyleSheet, Text, View } from 'react-native';
import { getRoadSign, getSignImage } from '@/data/roadSigns';

export function QuestionIllustration({ signId, questionId }: { signId: string | undefined; questionId?: string }) {
  // Older saved items asked about a single phase but referenced arrow-face artwork.
  // Keep their wording, options, answers and scores; show the phase they actually ask about.
  const savedPhase = questionId === 'sign-S2' && signId === 'S2' ? 'red' :
    questionId === 'sign-S3' && signId === 'S3' ? 'amber' : undefined;
  if (savedPhase) {
    return (
      <View style={styles.frame}>
        <View accessible accessibilityRole="image" accessibilityLabel={`A traffic signal with only its ${savedPhase === 'red' ? 'top red' : 'middle amber'} lamp illuminated.`} style={styles.signal}>
          {['red', 'amber', 'green'].map(phase => <View key={phase} style={[styles.lamp, { backgroundColor: phase === savedPhase ? savedPhase === 'red' ? '#dc2626' : '#facc15' : '#334155' }]} />)}
        </View>
      </View>
    );
  }
  const sign = getRoadSign(signId);
  if (!sign) return null;
  return (
    <View style={styles.frame}>
      <Image source={getSignImage(sign.id)} accessibilityLabel={sign.appearance} accessible style={styles.image} resizeMode="contain" />
      {sign.isSignalFace && <Text style={styles.caption}>The diagram shows the possible signal lamps. Respond to the aspect named in the question.</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  frame: { backgroundColor: '#fff', padding: 12, alignItems: 'center', borderRadius: 14, borderWidth: 1, borderColor: '#e2e8f0', marginBottom: 16 },
  image: { width: '100%', maxWidth: 300, height: 180 },
  signal: { backgroundColor: '#0f172a', padding: 12, borderRadius: 16, gap: 8 },
  lamp: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#64748b' },
  caption: { color: '#475569', fontSize: 12, lineHeight: 18, marginTop: 12 },
});
