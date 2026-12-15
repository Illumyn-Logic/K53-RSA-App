import { Screen } from '@/components/ui/Screen';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import categoriesData from '@/data/categories.json';
import { getQuestionPool } from '@/utils/testEngine';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { RoadRulesCourse } from '@/components/study/RoadRulesCourse';
import { RoadSignsCourse } from '@/components/study/RoadSignsCourse';
import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { VehicleSelector } from '@/components/VehicleSelector';
import { getLearnerRoute } from '@/utils/learningPath';
import { SectionHeading } from '@/components/ui/SectionHeading';
import type { VehicleType } from '@/types/models';

export default function StudyCategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const primaryVehicle = useAppStore((state) => state.selectedVehicleType);
  const [browsingVehicle, setBrowsingVehicle] = useState<VehicleType | null>(null);
  const vehicle = browsingVehicle ?? primaryVehicle;
  const category = categoriesData.categories.find((c) => c.id === id);
  const questions = category ? getQuestionPool(category.id) : [];

  if (category?.id === 'road_rules') return <RoadRulesCourse />;
  if (category?.id === 'road_signs') return <RoadSignsCourse />;

  if (!category) {
    return (
      <Screen contentStyle={styles.centered}>
        <Text style={styles.title}>Category not found</Text>
        <Button title="Back to Study" onPress={() => router.dismissTo('/(tabs)/study')} />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <Button title="Back to Study" variant="outline" onPress={() => router.dismissTo('/(tabs)/study')} />
      <Text accessibilityRole="header" style={styles.title}>
        {category.name}
      </Text>
      <SectionHeading title={`${getLearnerRoute(vehicle).label} controls`} icon="vehicle-controls" />
      <VehicleSelector value={vehicle} onChange={setBrowsingVehicle} />
      <Text style={styles.explanation}>Browse any class without changing your primary preference. The notes below cover the existing shared introduction; full class-specific controls material is still to come.</Text>
      {vehicle === 'code1' && <Button title="Open motorcycle controls and modules" onPress={() => router.push('/motorcycle')} />}
      <Text style={styles.subtitle}>{questions.length} introductory review notes</Text>
      <Text style={styles.explanation}>Read the key ideas below, then practise this topic. Use the official study resources for full coverage.</Text>

      {questions.map((q) => (
        <Card key={q.id} style={styles.card}>
          <Text style={styles.question}>{q.question}</Text>
          <View style={styles.answerBox}>
            <Text style={styles.answerLabel}>KEY POINT</Text>
            <Text style={styles.answer}>{q.options[q.correctAnswer]}</Text>
          </View>
          <Text style={styles.explanation}>{q.explanation}</Text>
        </Card>
      ))}
      <Button title="Practise this topic" disabled={!questions.length} onPress={() => router.dismissTo({ pathname: '/(tabs)/practice', params: { category: category.id } })} />
      <Button title="Official study resources" variant="outline" onPress={() => router.push('/resources')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 16 },
  card: { marginBottom: 12 },
  question: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  explanation: { fontSize: 14, lineHeight: 22, color: '#475569' },
  answerBox: { borderRadius: 12, backgroundColor: '#eff6ff', padding: 12, gap: 6, marginVertical: 10 },
  answerLabel: { fontSize: 10, letterSpacing: 1, fontWeight: '700', color: '#1d4ed8' },
  answer: { fontSize: 16, lineHeight: 23, fontWeight: '600', color: '#172554' },
});
