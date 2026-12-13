import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { getRoadSign, getSignImage } from '@/data/roadSigns';

export function RelatedSigns({ ids }: { ids: string[] | undefined }) {
  const router = useRouter();
  const signs = (ids ?? []).flatMap((id) => { const sign = getRoadSign(id); return sign ? [sign] : []; });
  if (!signs.length) return null;
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.title}>Recognise the signs</Text>
      {signs.map((sign) => (
        <TouchableOpacity key={sign.id} accessibilityRole="button" accessibilityLabel={`Learn ${sign.name}, ${sign.id}`} style={styles.card} onPress={() => router.push({ pathname: '/study/road_signs/[signId]', params: { signId: sign.id } })}>
          <Image source={getSignImage(sign.id)} style={styles.image} resizeMode="contain" accessible={false} aria-hidden />
          <View style={styles.copy}><Text style={styles.code}>{sign.id}</Text><Text style={styles.name}>{sign.name}</Text></View>
          <Text style={styles.arrow} aria-hidden>→</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  section: { gap: 10 }, title: { fontSize: 18, lineHeight: 26, fontWeight: '700', color: '#172554' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 14, gap: 14, borderRadius: 16, borderWidth: 1, borderColor: '#e2e8f0' },
  image: { width: 60, height: 60 }, copy: { flex: 1, gap: 4 }, code: { fontSize: 10, color: '#1d4ed8', fontWeight: '700' }, name: { fontSize: 15, fontWeight: '600', color: '#172554' }, arrow: { color: '#1d4ed8', fontSize: 20 },
});
