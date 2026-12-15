import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAppStore } from '@/store/useAppStore';
import { CategoryCard } from '@/components/study/CategoryCard';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { theme } from '@/constants/theme';
import { getLearnerRoute, getLearningPath, learnerRoutes } from '@/utils/learningPath';

export default function StudyScreen() {
  const router = useRouter();
  const history = useAppStore((state) => state.testHistory);
  const vehicle = useAppStore((state) => state.selectedVehicleType);
  const setVehicle = useAppStore((state) => state.setVehicleType);
  const route = getLearnerRoute(vehicle);
  const { topics, nextTopic, practisedCount, noteCount, lessonCount, signCount } = getLearningPath(history);
  const resources = [
    { title: 'Learner’s licence guide', detail: 'Bookings, documents and test-day preparation', icon: 'document-text-outline' as const, href: '/learners-guide' as const },
    { title: 'Official study resources', detail: 'Go deeper with the official learner manuals', icon: 'library-outline' as const, href: '/resources' as const },
    ...(vehicle === 'code1' ? [] : [{ title: 'Motorcycle learning path', detail: 'An alternative route for Code 1 learners', icon: 'bicycle-outline' as const, href: '/motorcycle' as const }]),
  ];
  return (
    <Screen edges={['top', 'left', 'right']}>
      <FlatList
        style={styles.listView}
        data={topics}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.pageHeading}>
              <View style={styles.headingCopy}>
                <Text style={styles.eyebrow}>ONE TOPIC AT A TIME</Text>
                <Text accessibilityRole="header" style={styles.title}>Learn</Text>
              </View>
              <View style={styles.bookIcon} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
                <Ionicons name="book-outline" size={27} color={theme.colors.primary} />
              </View>
            </View>
            <Text style={styles.body}>Build your road knowledge with a clear place to start and an easy next step.</Text>
            <View style={styles.routeCard}>
              <Text style={styles.label}>Your learner route</Text>
              <View style={styles.routeOptions} accessibilityRole="radiogroup" accessibilityLabel="Learner vehicle route">
                {learnerRoutes.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    accessibilityRole="radio"
                    accessibilityLabel={option.label}
                    accessibilityState={{ checked: option.id === vehicle }}
                    aria-checked={option.id === vehicle}
                    onPress={() => setVehicle(option.id)}
                    style={[styles.routeOption, option.id === vehicle && styles.routeOptionActive]}
                  >
                    <Text style={[styles.routeOptionText, option.id === vehicle && styles.routeOptionTextActive]}>{option.shortLabel}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.routeName}>{route.label}</Text>
              <Text style={styles.routeMeta}>Learner {route.learnerCode}{vehicle !== 'code1' ? ` · ${route.drivingCode}` : ''}</Text>
              <Text style={styles.small}>Study the shared foundations, with vehicle-specific notes in the road-rules lessons. The introductory practice questions are shared across routes.</Text>
            </View>
            {nextTopic && (
              <View style={styles.hero}>
                <View style={styles.heroTop}>
                  <Text style={styles.heroEyebrow}>{nextTopic.score === null ? 'RECOMMENDED NEXT' : 'A TOPIC TO REVISIT'}</Text>
                  <View style={styles.stepBadge}><Text style={styles.stepBadgeText}>0{nextTopic.step} / 0{topics.length}</Text></View>
                </View>
                <Text accessibilityRole="header" style={styles.heroTitle}>{nextTopic.name}</Text>
                <Text style={styles.heroBody}>{nextTopic.score === null ? 'Read the key ideas, then check your understanding with practice.' : 'Revisit your lowest-scoring topic, then try another practice set.'}</Text>
                <Button title={`Study ${nextTopic.name}`} onPress={() => router.push({ pathname: '/study/[id]', params: { id: nextTopic.id } })} style={styles.heroButton} />
              </View>
            )}
            {vehicle === 'code1' && (
              <View style={styles.motorcycleCard}>
                <Text style={styles.label}>Add your motorcycle modules</Text>
                <Text style={styles.body}>Pair the shared foundations with the motorcycle learning path and its rider-focused notes.</Text>
                <Button title="Open motorcycle modules" variant="outline" onPress={() => router.push('/motorcycle')} />
              </View>
            )}
            <View style={styles.pathHeading}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>Your learning path</Text>
              <Text style={styles.pathCount}>{practisedCount} / {topics.length} topics practised</Text>
            </View>
            <Text style={styles.pathHint}>01 Road Signs, Signals &amp; Markings. 02 Rules of the Road. 03 Vehicle Controls. This is a recommended foundation, not a restriction. Explore any topic or vehicle class.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            score={item.score}
            step={item.step}
            recommended={item.id === nextTopic?.id}
            onPress={() => router.push({ pathname: '/study/[id]', params: { id: item.id } })}
          />
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <View style={styles.practiceCard}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>Turn learning into practice</Text>
              <Text style={styles.body}>Try a practice set and review your answers to see which ideas need another look.</Text>
              <Button title="Set up practice" onPress={() => router.push('/(tabs)/practice')} />
            </View>
            <Text style={styles.small}>{signCount} sign illustrations, {lessonCount} road-rules lessons and {noteCount} introductory controls notes across {topics.length} topics. Use the official manuals for full study coverage. Topic scores come from completed practice, including mixed sets.</Text>
            <Text accessibilityRole="header" style={styles.sectionTitle}>Useful resources</Text>
            <View style={styles.resourceList}>
              {resources.map((resource) => (
                <TouchableOpacity key={resource.href} accessibilityRole="button" accessibilityLabel={resource.title} onPress={() => router.push(resource.href)} style={styles.resource}>
                  <Ionicons name={resource.icon} size={23} color={theme.colors.primary} />
                  <View style={styles.resourceCopy}>
                    <Text style={styles.resourceTitle}>{resource.title}</Text>
                    <Text style={styles.small}>{resource.detail}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={theme.colors.muted} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        }
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  listView: { flex: 1 },
  list: { paddingBottom: 24 },
  header: { gap: 16, marginBottom: 16 },
  pageHeading: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, alignItems: 'center' },
  headingCopy: { flex: 1, gap: 6 },
  eyebrow: { color: theme.colors.primary, fontSize: 11, letterSpacing: 1.2, fontWeight: '700' },
  title: { fontSize: 34, fontWeight: '800', color: '#172554' },
  bookIcon: { width: 54, height: 54, borderRadius: 18, backgroundColor: '#e8edfc', alignItems: 'center', justifyContent: 'center' },
  body: { color: theme.colors.muted, fontSize: 15, lineHeight: 23 },
  label: { fontSize: 16, fontWeight: '700', color: '#172554' },
  small: { color: theme.colors.muted, fontSize: 12, lineHeight: 19 },
  routeCard: { backgroundColor: '#ffffff', borderRadius: 20, padding: 16, gap: 10, borderWidth: 1, borderColor: '#e2e8f0' },
  routeOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  routeOption: { flex: 1, minWidth: 76, minHeight: 48, borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 12, alignItems: 'center', justifyContent: 'center' },
  routeOptionActive: { backgroundColor: '#eff6ff', borderColor: theme.colors.primary },
  routeOptionText: { fontSize: 12, fontWeight: '600', color: theme.colors.muted, textAlign: 'center' },
  routeOptionTextActive: { color: theme.colors.primary },
  routeName: { color: '#172554', fontSize: 18, fontWeight: '700', marginTop: 2 },
  routeMeta: { color: theme.colors.primary, fontSize: 13, fontWeight: '600' },
  hero: { backgroundColor: '#172554', borderRadius: 24, padding: 22, gap: 14 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  heroEyebrow: { color: '#bfdbfe', fontSize: 10, fontWeight: '700', letterSpacing: 1.2 },
  stepBadge: { borderRadius: 20, paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#2a4074' },
  stepBadgeText: { fontSize: 11, color: '#ffffff', fontWeight: '700' },
  heroTitle: { color: '#ffffff', fontSize: 28, fontWeight: '800' },
  heroBody: { color: '#d5dff1', fontSize: 14, lineHeight: 22 },
  heroButton: { borderRadius: 14, marginTop: 2 },
  motorcycleCard: { backgroundColor: '#eef2ff', borderRadius: 20, padding: 18, gap: 12 },
  pathHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  sectionTitle: { color: '#172554', fontSize: 20, fontWeight: '700' },
  pathCount: { fontSize: 12, fontWeight: '600', color: theme.colors.muted },
  pathHint: { color: theme.colors.muted, fontSize: 13, lineHeight: 20, marginTop: -4 },
  footer: { gap: 16, marginTop: 8 },
  practiceCard: { backgroundColor: '#e7f1ec', borderRadius: 20, padding: 20, gap: 12 },
  resourceList: { borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#ffffff', overflow: 'hidden' },
  resource: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12, minHeight: 72, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  resourceCopy: { flex: 1, gap: 4 },
  resourceTitle: { color: '#172554', fontSize: 14, fontWeight: '600' },
});
