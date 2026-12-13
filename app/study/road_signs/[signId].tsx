import { useLocalSearchParams } from 'expo-router';
import { RoadSignReader } from '@/components/study/RoadSignsCourse';

export default function RoadSignScreen() {
  const { signId } = useLocalSearchParams<{ signId: string }>();
  return <RoadSignReader signId={signId} />;
}
