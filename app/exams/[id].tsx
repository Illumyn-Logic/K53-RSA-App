import { useCallback } from 'react';
import { Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { AssessmentRunner } from '@/components/assessment/AssessmentRunner';
import { ExamIllustrations } from '@/components/assessment/ExamIllustrations';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { examQuestionView } from '@/utils/examEngine';
import { resolveExamMedia } from '@/data/examMedia';
import { getPreparationForDemo } from '@/data/examCatalogue';

export default function ExaminationScreen() {
  const { id, paperId, paperVersion } = useLocalSearchParams<{ id: string; paperId?: string; paperVersion?: string }>();
  const router = useRouter();
  const demo = useAppStore(state => state.demoAttempt);
  const attempts = useAppStore(state => state.mockAttempts);
  const answer = useAppStore(state => state.answerExam);
  const navigate = useAppStore(state => state.navigateExam);
  const submit = useAppStore(state => state.submitExam);
  const abandon = useAppStore(state => state.abandonExam);
  const result = useAppStore(state => state.mockHistory.find(result => result.id === id) ?? (state.demoResult?.id === id ? state.demoResult : null));
  const attempt = demo?.id === id ? demo : Object.values(attempts).find(attempt => attempt.id === id);
  const preparation = getPreparationForDemo(attempt, paperId, paperVersion);
  const finish = useCallback(() => {
    const result = submit(id);
    const returned = getPreparationForDemo(result?.attempt, paperId, paperVersion);
    if (result) router.replace({ pathname: '/exams/results', params: { id: result.id,
      ...(returned ? { paperId: returned.paper.id, paperVersion: returned.paper.version } : {}) } });
  }, [id, paperId, paperVersion, router, submit]);
  if (!attempt || (attempt.set.publication === 'development-preview' && !__DEV__) ||
      !attempt.set.questions.every(q => q.media.every(media => resolveExamMedia(media) !== undefined))) return <Screen scroll>
    <Text accessibilityRole="header">Examination session unavailable</Text>
    <Text>{result ? 'This paper has already been submitted.' : 'Open the examination list to resume a saved paper or choose an available one. Some development content requires its original reviewed assets.'}</Text>
    {result && <Button title="View examination result" onPress={() => router.replace({ pathname: '/exams/results', params: { id } })} />}
    <Button title="Open examinations" onPress={() => router.replace('/exams')} />
  </Screen>;
  return <AssessmentRunner mode={attempt.set.mode} questions={attempt.set.questions.map(examQuestionView)} answers={attempt.answers}
      index={attempt.currentIndex} expiresAt={attempt.expiresAt}
      onAnswer={(index, value) => answer(id, index, value)} onNavigate={index => navigate(id, index)} onSubmit={finish}
      onExit={() => {
        if (attempt.set.mode === 'demo') abandon(id);
        if (preparation) router.replace({ pathname: '/exams', params: { paperId: preparation.paper.id, paperVersion: preparation.paper.version, code: String(preparation.learnerCode) } });
        else router.replace('/exams');
      }}
      illustrations={attempt.set.questions[attempt.currentIndex].media.length
        ? <ExamIllustrations media={attempt.set.questions[attempt.currentIndex].media} /> : undefined}
      notice={attempt.set.publication === 'development-preview' && <Text accessibilityRole="alert" style={{ padding: 12, color: '#92400e', backgroundColor: '#fffbeb' }}>Development preview · provisional source answers. Review required before deployment.</Text>} />;
}
