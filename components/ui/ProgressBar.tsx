import { StyleSheet, View } from 'react-native';

type ProgressBarProps = {
  progress: number;
  height?: number;
  color?: string;
};

export function ProgressBar({ progress, height = 8, color = '#1d4ed8' }: ProgressBarProps) {
  const normalized = Number.isFinite(progress) ? Math.max(0, Math.min(progress, 1)) : 0;

  return (
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(normalized * 100) }} style={[styles.container, { height }]}>
      <View style={[styles.fill, { width: `${normalized * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});
