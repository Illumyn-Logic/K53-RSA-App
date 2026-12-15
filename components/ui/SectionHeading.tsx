import { Text, View, StyleSheet } from 'react-native';
import { AppIcon, type K53IconName } from './AppIcon';
import { theme } from '@/constants/theme';

export function SectionHeading({ title, icon }: { title: string; icon: K53IconName }) {
  return <View style={styles.row}><AppIcon name={icon} /><Text accessibilityRole="header" style={styles.text}>{title}</Text></View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  text: { flex: 1, fontSize: 20, fontWeight: '700', color: theme.colors.text },
});
