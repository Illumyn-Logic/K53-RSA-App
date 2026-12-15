import { useCallback, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { categoryName, getQuestionPool, getQuestions } from '@/utils/testEngine';
import type { VehicleType } from '@/types/models';
import categoriesData from '@/data/categories.json';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DAILY_MIN_ANSWERS, DAILY_BONUS_XP } from '@/utils/dailyActivity';

export default function PracticeScreen() {
  const router = useRouter();
  const { category: requestedCategory, daily } = useLocalSearchParams<{ category?: string; daily?: string }>();
  const selectedVehicle = useAppStore((state) => state.selectedVehicleType);
  const [practiceVehicle, setPracticeVehicle] = useState<VehicleType | null>(null);
  const currentTest = useAppStore((state) => state.currentTest);
  const startTest = useAppStore((state) => state.startTest);
  const [category, setCategory] = useState('all');
  const [requestedCount, setRequestedCount] = useState(10);
  const [confirmReplace, setConfirmReplace] = useState(false);
  useFocusEffect(useCallback(() => {
    if (requestedCategory === 'all' || (typeof requestedCategory === 'string' && categoriesData.categories.some((item) => item.id === requestedCategory))) {
      setCategory(requestedCategory);
      setConfirmReplace(false);
    }
    if (daily === '1' && requestedCategory === 'all') setRequestedCount(DAILY_MIN_ANSWERS);
  }, [requestedCategory, daily]));
  const available = getQuestionPool(category).length;
  const questionCount = Math.min(requestedCount, available);
  const counts = [...new Set([5, 10, 20, 30, 50, available].filter((count) => count > 0 && count <= available))].sort((a, b) => a - b);
  const launch = () => {
    const questions = getQuestions(category, questionCount);
    if (!questions.length) return;
    const id = startTest(category, questions, practiceVehicle ?? selectedVehicle);
    setConfirmReplace(false);
    router.push({ pathname: '/test/[id]', params: { id } });
  };
  return (
    <Screen scroll edges={['top', 'left', 'right']}>
      <Text style={styles.title}>Practice</Text>
      <Card>
        <SectionHeading title="Quick Play" icon="quick-play" />
        <Text style={styles.body}>Short educational sets with immediate feedback. Choose mixed questions or a topic below.</Text>
      </Card>
      <Card>
        <SectionHeading title="Test — Mock Examination" icon="mock-test" />
        <Text style={styles.body}>Timed mock examinations for learner Codes 1, 2 and 3 are coming soon. Use Quick Play below to learn with immediate feedback.</Text>
        <Button title="Mock examinations — Coming soon" disabled onPress={() => undefined} />
      </Card>
      <Text accessibilityRole="header" style={styles.label}>Configure Quick Play</Text>
      <Text style={styles.body}>Build confidence with immediate feedback and a 30-minute practice set.</Text>
      {currentTest && (
        <Card>
          <Text style={styles.label}>Continue your saved practice</Text>
          <Text style={styles.body}>{categoryName(currentTest.category)}: {currentTest.answers.filter((a) => a !== null).length} of {currentTest.questions.length} answered. The timer continues while you are away.</Text>
          <Button title="Resume practice" onPress={() => router.push({ pathname: '/test/[id]', params: { id: currentTest.id } })} />
        </Card>
      )}
      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Category</Text>
        <Picker style={Platform.OS === 'web' ? styles.webPicker : undefined} accessibilityLabel="Practice category" selectedValue={category} onValueChange={(value) => { setCategory(String(value)); setConfirmReplace(false); }}>
          <Picker.Item label="Mixed practice" value="all" />
          {categoriesData.categories.map((c) => <Picker.Item key={c.id} label={c.name} value={c.id} />)}
        </Picker>
      </View>
      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Questions</Text>
        <Picker style={Platform.OS === 'web' ? styles.webPicker : undefined} accessibilityLabel="Number of questions" selectedValue={questionCount} onValueChange={(value) => setRequestedCount(Number(value))}>
          {counts.map((count) => <Picker.Item key={count} label={String(count)} value={count} />)}
        </Picker>
        <Text style={styles.body}>{available} questions available in this category.</Text>
      </View>
      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Learner vehicle category</Text>
        <Picker style={Platform.OS === 'web' ? styles.webPicker : undefined} accessibilityLabel="Learner vehicle category" selectedValue={practiceVehicle ?? selectedVehicle} onValueChange={(value) => setPracticeVehicle(value as VehicleType)}>
          <Picker.Item label="Code 2: Light motor vehicle (Code 8)" value="code8" />
          <Picker.Item label="Code 3: Heavy motor vehicle" value="code10" />
          <Picker.Item label="Code 1: Motorcycle" value="code1" />
        </Picker>
      </View>
      <Text style={styles.body}>This set’s vehicle selection does not change your primary preference in Profile.</Text>
      <Text style={styles.body}>{questionCount >= DAILY_MIN_ANSWERS ? `Answer all ${questionCount} questions and submit to qualify for the +${DAILY_BONUS_XP} daily bonus, once per local day.` : `This set is too short for the daily bonus. Choose mixed or signs practice with at least ${DAILY_MIN_ANSWERS} questions to qualify.`}</Text>
      <Text style={styles.body}>This introductory question bank is shared across vehicle categories. The 80% practice target is a learning goal; it is not an official exam pass mark.</Text>
      {confirmReplace ? (
        <Card>
          <Text style={styles.label}>Replace saved practice?</Text>
          <Text style={styles.body}>Starting a new set discards the answers in your unfinished practice.</Text>
          <Button title="Discard unfinished practice and start" onPress={launch} />
          <Button title="Keep saved practice" variant="outline" onPress={() => setConfirmReplace(false)} style={styles.spaced} />
        </Card>
      ) : (
        <Button title={currentTest ? 'Start a new practice set' : 'Start practice'} disabled={!available} onPress={() => currentTest ? setConfirmReplace(true) : launch()} />
      )}
    </Screen>
  );
}
const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700', color: '#111827' },
  body: { fontSize: 14, color: '#475569', lineHeight: 21, marginBottom: 8 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  pickerContainer: { backgroundColor: '#fff', borderRadius: 12, padding: 12 },
  spaced: { marginTop: 8 },
  webPicker: { height: 48, fontSize: 16, width: '100%' },
});
