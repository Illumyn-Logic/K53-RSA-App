import { useLocalSearchParams } from 'expo-router';
import { RoadRuleLessonReader } from '@/components/study/RoadRulesCourse';

export default function RoadRuleLessonScreen() {
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  return <RoadRuleLessonReader lessonId={lessonId} />;
}
