import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { categoryName, PRACTICE_TARGET } from '@/utils/testEngine';
import { categoryStats } from '@/utils/progress';
import { calendarDayDifference } from '@/utils/dates';
import { useToday } from '@/hooks/useToday';

export default function ProgressScreen() {
  const router = useRouter();
  const history = useAppStore((state) => state.testHistory);
  const game = useAppStore((state) => state.gamification);
  const resetProgress = useAppStore((state) => state.resetProgress);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const today = useToday();
  const streak = game.lastActiveDate && calendarDayDifference(today, game.lastActiveDate) <= 1 ? game.streak : 0;
  const average = history.length ? Math.round(history.reduce((sum, result) => sum + result.score, 0) / history.length) : 0;
  const reachedTarget = history.filter((result) => result.score >= PRACTICE_TARGET).length;
  const weak = Object.entries(categoryStats(history)).filter(([, stats]) => stats.score < PRACTICE_TARGET);
  async function deleteProgress() {
    setResetting(true);
    const saved = await resetProgress();
    setResetting(false);
    setConfirmReset(false);
    setResetMessage(saved ? 'Learning progress has been reset.' :
      'Progress was cleared for this session, but device storage could not be updated. Saved records may return when you reopen the app. Retry the reset or clear app data in your device or browser settings.');
  }
  return (
    <Screen edges={['top', 'left', 'right']}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={<View style={styles.header}>
          <Text style={styles.title}>Your progress</Text>
          <Card>
            <Text style={styles.section}>Mock examinations</Text>
            <Text style={styles.body}>Paper results are kept separately from Quick Play scores, XP and learning recommendations.</Text>
            <Button title="Open examination history" variant="outline" onPress={() => router.push('/exams')} />
          </Card>
          <Card>
            <Text style={styles.value}>{game.xp} XP</Text>
            <Text style={styles.body}>Current streak: {streak} days</Text>
            <Text style={styles.body}>{game.badges.length ? 'Badges: ' + game.badges.join(', ') : 'Complete daily Quick Play activities to build your streak.'}</Text>
            <Button title="View badge collection" variant="outline" onPress={() => router.push('/(tabs)/profile')} />
          </Card>
          <View style={styles.stats}>
            <Card style={styles.stat}><Text style={styles.value}>{history.length}</Text><Text>Sets</Text></Card>
            <Card style={styles.stat}><Text style={styles.value}>{average}%</Text><Text>Average</Text></Card>
            <Card style={styles.stat}><Text style={styles.value}>{reachedTarget}</Text><Text>On target</Text></Card>
          </View>
          {weak.length > 0 && <Card>
            <Text style={styles.section}>Topics to strengthen</Text>
            {weak.map(([category, stats]) => <Button key={category} title={categoryName(category) + ' (' + stats.score + '%)'} onPress={() => router.push({ pathname: '/study/[id]', params: { id: category } })} variant="outline" style={styles.spaced} />)}
          </Card>}
          <Text style={styles.section}>Practice history</Text>
          <Text style={styles.body}>Your latest 100 sets are stored on this device. Select a result to review your answers.</Text>
        </View>}
        ListEmptyComponent={<View style={styles.header}><Text style={styles.body}>No practice completed yet.</Text><Button title="Start practicing" onPress={() => router.push('/(tabs)/practice')} /></View>}
        renderItem={({ item }) => <Card style={styles.history}>
          <View style={styles.row}><Text style={styles.category}>{categoryName(item.category)}</Text><Text style={styles.value}>{item.score}%</Text></View>
          <Text style={styles.body}>{new Date(item.date).toLocaleDateString()} / {item.correctAnswers} of {item.totalQuestions} correct</Text>
          <ProgressBar progress={item.score / 100} />
          <Button title="Review answers" variant="outline" onPress={() => router.push({ pathname: '/test/results', params: { id: item.id } })} style={styles.spaced} />
        </Card>}
        ListFooterComponent={<View style={styles.header}>
          <Text style={styles.body}>Progress stays on this device. Uninstalling the app or clearing browser data can remove it.</Text>
          <Button title="Privacy and app information" variant="outline" onPress={() => router.push('/about')} />
          {resetMessage && <Text accessibilityRole="alert" style={styles.body}>{resetMessage}</Text>}
          {confirmReset ? <>
            <Text style={styles.body}>Delete practice and examination history, saved attempts, XP, streaks and module completion? This cannot be undone.</Text>
            <Button title={resetting ? 'Deleting progress...' : 'Delete learning progress'} disabled={resetting} onPress={() => { void deleteProgress(); }} />
            <Button title="Cancel" disabled={resetting} variant="outline" onPress={() => setConfirmReset(false)} />
          </> : <Button title="Reset learning progress" variant="outline" onPress={() => setConfirmReset(true)} />}
        </View>}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  list: { paddingBottom: 20 },
  header: { gap: 12, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '700' },
  section: { fontSize: 18, fontWeight: '600' },
  body: { color: '#475569', fontSize: 14, lineHeight: 21, marginVertical: 4 },
  stats: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  stat: { flexGrow: 1, alignItems: 'center' },
  value: { fontSize: 22, fontWeight: '700' },
  history: { marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  category: { fontSize: 16, fontWeight: '600', flex: 1 },
  spaced: { marginTop: 8 },
});
