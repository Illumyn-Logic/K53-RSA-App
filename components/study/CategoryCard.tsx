import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { theme } from '@/constants/theme';
import { AppIcon } from '@/components/ui/AppIcon';

type CategoryCardProps = {
  category: { id: string; name: string; icon: string; description: string; questionCount: number; lessonCount?: number; signCount?: number };
  score: number | null;
  step: number;
  recommended: boolean;
  onPress: () => void;
};

export function CategoryCard({ category, score, step, recommended, onPress }: CategoryCardProps) {
  const status = score === null ? 'Not practised yet' : `${score}% practice score`;
  const contentCount = category.signCount ? `${category.signCount} illustrations` : category.lessonCount ? `${category.lessonCount} lessons` : `${category.questionCount} review notes`;
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`Step ${step}: ${category.name}. ${contentCount}. ${status}.${recommended ? ' Recommended next.' : ''}`}
      onPress={onPress}
      style={[styles.card, recommended && styles.recommendedCard]}
    >
      <View style={styles.heading}>
        <View style={styles.icon} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
          <AppIcon name={category.id === 'road_signs' ? 'road-signs' : category.id === 'road_rules' ? 'road-rules' : 'vehicle-controls'} />
        </View>
        <View style={styles.titleWrap}>
          <Text style={styles.step}>STEP {String(step).padStart(2, '0')}{recommended ? ' · UP NEXT' : ''}</Text>
          <Text style={styles.title}>{category.name}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={theme.colors.muted} />
      </View>
      <Text style={styles.description}>{category.description}</Text>
      <View style={styles.meta}>
        <Text style={styles.count}>{contentCount}</Text>
        <Text style={[styles.status, score !== null && styles.score]}>{status}</Text>
      </View>
      {score !== null && <ProgressBar progress={score / 100} height={4} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#ffffff', padding: 18, borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0', gap: 12, marginBottom: 12 },
  recommendedCard: { borderColor: '#93b4f5', backgroundColor: '#f8faff' },
  heading: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  icon: { width: 46, height: 46, borderRadius: 14, backgroundColor: '#eef2ff', alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 25 },
  titleWrap: { flex: 1, gap: 4 },
  step: { fontSize: 10, fontWeight: '700', letterSpacing: 1, color: theme.colors.primary },
  title: { fontSize: 18, fontWeight: '700', color: '#172554' },
  description: { fontSize: 14, lineHeight: 21, color: theme.colors.muted },
  meta: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 },
  count: { fontSize: 12, color: theme.colors.muted },
  status: { fontSize: 12, fontWeight: '600', color: theme.colors.muted },
  score: { color: theme.colors.primary },
});
