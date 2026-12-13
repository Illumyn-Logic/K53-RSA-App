import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getSignFamily, getSignImage, type RoadSign } from '@/data/roadSigns';

export function SignCard({ sign, onPress }: { sign: RoadSign; onPress: () => void }) {
  return (
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={`Learn ${sign.name}, ${sign.id}`} onPress={onPress} style={styles.card}>
      <View style={styles.imageBox}><Image source={getSignImage(sign.id)} style={styles.image} resizeMode="contain" accessible={false} aria-hidden /></View>
      <Text style={styles.code}>{sign.code}</Text>
      <Text style={styles.name}>{sign.name}</Text>
      <Text style={styles.category}>{getSignFamily(sign.family)?.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, minWidth: 0, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 18, padding: 14, gap: 5 },
  imageBox: { alignItems: 'center', justifyContent: 'center', paddingVertical: 6 },
  image: { width: '100%', height: 110 },
  code: { fontSize: 10, letterSpacing: 1, fontWeight: '700', color: '#1d4ed8', marginTop: 5 },
  name: { fontSize: 15, lineHeight: 21, fontWeight: '700', color: '#172554' },
  category: { fontSize: 12, lineHeight: 18, color: '#64748b' },
});
