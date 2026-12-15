import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { learnerRoutes } from '@/utils/learningPath';
import type { VehicleType } from '@/types/models';
import { AppIcon } from '@/components/ui/AppIcon';
import { theme } from '@/constants/theme';

export function VehicleSelector({ value, onChange, label = 'Browse vehicle classes' }: { value: VehicleType | null; onChange: (value: VehicleType) => void; label?: string }) {
  return <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.row}>
    {learnerRoutes.map((route) => <TouchableOpacity key={route.id} accessibilityRole="radio" accessibilityLabel={route.label}
      accessibilityState={{ checked: value === route.id }} aria-checked={value === route.id} onPress={() => onChange(route.id)}
      style={[styles.option, value === route.id && styles.active]}>
      <AppIcon name={route.id === 'code1' ? 'motorcycle' : route.id === 'code8' ? 'light-vehicle' : 'heavy-vehicle'} />
      <Text style={styles.text}>{route.shortLabel}</Text>
    </TouchableOpacity>)}
  </View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 10 },
  option: { flex: 1, minWidth: 100, minHeight: 80, gap: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.md, padding: 12 },
  active: { borderColor: theme.colors.primary, backgroundColor: '#eff6ff' },
  text: { fontSize: 14, color: theme.colors.text, textAlign: 'center' },
});
