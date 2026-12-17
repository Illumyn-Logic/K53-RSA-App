import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ExamIllustrations } from '@/components/assessment/ExamIllustrations';
import { QuestionIllustration } from '@/components/study/QuestionIllustration';
import { categoryName } from '@/utils/testEngine';
import { theme } from '@/constants/theme';
import { getPreparationForDemo } from '@/data/examCatalogue';
import { examKey } from '@/utils/examEngine';

export default function ExaminationResults() {
  const { id, paperId, paperVersion } = useLocalSearchParams<{ id: string; paperId?: string; paperVersion?: string }>();
  const router = useRouter();
  const [incorrectOnly, setIncorrectOnly] = useState(false);
  const [reviewPosition, setReviewPosition] = useState(0);
  const [startError, setStartError] = useState<string | null>(null);
  const start = useAppStore(state => state.startExam);
  const attempts = useAppStore(state => state.mockAttempts);
  const result = useAppStore(state => state.mockHistory.find(result => result.id === id) ?? (state.demoResult?.id === id ? state.demoResult : null));
  if (!result || (result.attempt.set.publication === 'development-preview' && !__DEV__)) return <Screen scroll>
    <Text style={styles.title}>Examination result unavailable</Text>
    <Text style={styles.body}>Demonstration results last only for this session. Saved mock results can be opened from the examination list.</Text>
    <Button title="Open examinations" onPress={() => router.replace('/exams')} />
  </Screen>;
  const { attempt } = result;
  const preview = attempt.set.publication === 'development-preview';
  const demo = attempt.set.mode === 'demo';
  const preparation = getPreparationForDemo(attempt, paperId, paperVersion);
  const savedPaper = preparation ? attempts[examKey(preparation.paper.id, preparation.paper.version)] : undefined;
  const reviewIndices = attempt.set.questions.map((_, index) => index)
    .filter(index => !incorrectOnly || attempt.answers[index] !== attempt.set.questions[index].correctAnswer);
  const position = Math.min(reviewPosition, Math.max(0, reviewIndices.length - 1));
  return <Screen scroll>
    <Text accessibilityRole="header" style={styles.title}>{demo ? 'Demonstration complete' : attempt.set.title}</Text>
    <Text style={styles.body}>Learner Code {attempt.learnerCode} · Paper version {attempt.set.version}</Text>
    {demo ? <Text style={styles.body}>You have tried navigation and submission. This activity has no XP, streak, practice-history or examination-history effect.</Text> : <>
      <Text style={styles.title}>{result.outcome === 'provisional' ? 'Provisional answer comparison' : result.outcome === 'passed' ? 'Paper targets reached' : 'Paper targets not reached'}</Text>
      <Text style={styles.body}>{result.correctAnswers}/{attempt.set.questions.length} {preview ? 'match the source suggestions' : 'correct'} · {result.score}%</Text>
      <Text style={styles.body}>{result.reason === 'expired' ? 'The original deadline ended this paper.' : 'You submitted this paper.'} Unanswered questions count as zero. Each required section has its own target; an overall percentage cannot override it.</Text>
    </>}
    {preview && <Card><Text accessibilityRole="alert" style={styles.notice}>Provisional answers—not a verified pass result. Source answers, category assignments, class applicability, timing, section targets and reuse permissions await review. This source is not an official question bank.</Text></Card>}
    {!demo && result.sections.map(section => <Card key={section.category}>
      <Text style={styles.heading}>{categoryName(section.category)}</Text>
      <Text style={styles.body}>{section.correct}/{section.total} · {section.answered} answered · {preview ? 'Provisional source target' : 'Paper target'}: {section.minCorrect}</Text>
      <Text style={styles.body}>{section.metTarget ? 'Target reached' : 'Target not reached'}{preview ? ' using source suggestions' : ''}</Text>
    </Card>)}
    {preparation && <Card>
      <Text style={styles.heading}>Ready for Test {preparation.paper.paperNumber}?</Text>
      <Text style={styles.body}>{savedPaper ? 'Your demonstration answers stay separate. Resume your saved paper; its original deadline has continued during the demonstration.' : 'Your demonstration answers stay separate. Start the full paper when you feel ready.'}</Text>
      {startError && <Text accessibilityRole="alert" style={styles.notice}>{startError}</Text>}
      <Button title={`${savedPaper ? 'Resume' : 'Start'} Test ${preparation.paper.paperNumber}`} onPress={() => {
        try {
          const attemptId = start(preparation.paper.id, preparation.paper.version, preparation.learnerCode);
          router.replace({ pathname: '/exams/[id]', params: { id: attemptId } });
        } catch (error) { setStartError(error instanceof Error ? error.message : 'This paper is unavailable.'); }
      }} />
      <Button title="Return to paper preparation" variant="outline" onPress={() => router.replace({ pathname: '/exams', params: {
        paperId: preparation.paper.id, paperVersion: preparation.paper.version, code: String(preparation.learnerCode),
      } })} />
    </Card>}
    <Button title="Choose an examination" onPress={() => router.replace('/exams')} />
    <Button title="Return to Quick Play" variant="outline" onPress={() => router.replace('/(tabs)/practice')} />
    <Text style={styles.title}>Review answers</Text>
    <Button title={incorrectOnly ? 'Show every question' : 'Show questions to review'} variant="outline" onPress={() => { setIncorrectOnly(value => !value); setReviewPosition(0); }} />
    {reviewIndices.length === 0 && <Text style={styles.body}>No unanswered or mismatched questions in this comparison.</Text>}
    {reviewIndices.slice(position, position + 1).map(index => {
      const question = attempt.set.questions[index];
      const answer = attempt.answers[index];
      return <Card key={question.id}>
        <Text style={styles.body}>Review {position + 1} of {reviewIndices.length} · Source question {question.number}</Text>
        <Text style={styles.heading}>{question.number}. {question.question}</Text>
        {question.media.length ? <ExamIllustrations media={question.media} /> :
          <QuestionIllustration signId={question.signId} questionId={question.ref.questionId} />}
        <Text style={styles.body}>Your answer: {answer === null ? 'Unanswered' : `${question.optionIds[answer]}: ${question.options[answer]}`}</Text>
        <Text style={styles.body}>{preview ? 'Source suggestion' : 'Correct answer'}: {question.optionIds[question.correctAnswer]}: {question.options[question.correctAnswer]}</Text>
        <Text style={styles.body}>{question.explanation || 'An explanation has not yet been reviewed.'}</Text>
        {question.sourcePage && <Text style={styles.body}>Source page {question.sourcePage} · {question.ref.questionId} · {question.sourceReview?.answerStatus}</Text>}
        {question.relatedSignIds.map(signId => <Button key={signId} title={`Explore related sign ${signId}`} variant="outline"
          onPress={() => router.push({ pathname: '/study/road_signs/[signId]', params: { signId } })} />)}
      </Card>;
    })}
    {reviewIndices.length > 0 && <>
      <Button title="Previous review question" variant="outline" disabled={position === 0} onPress={() => setReviewPosition(position - 1)} />
      <Button title="Next review question" variant="outline" disabled={position === reviewIndices.length - 1} onPress={() => setReviewPosition(position + 1)} />
    </>}
  </Screen>;
}
const styles = StyleSheet.create({ title: { fontSize: 24, fontWeight: '700', color: theme.colors.text },
  heading: { fontSize: 18, fontWeight: '600', color: theme.colors.text, marginBottom: 8 },
  body: { fontSize: 15, lineHeight: 23, color: theme.colors.muted, marginBottom: 10 }, notice: { fontSize: 15, lineHeight: 23, color: '#92400e' } });
