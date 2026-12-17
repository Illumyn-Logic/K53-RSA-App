import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { examCatalogue, examDemonstration, getExamPreparation, type ExamCatalogueEntry } from '@/data/examCatalogue';
import { examKey } from '@/utils/examEngine';
import { VehicleSelector } from '@/components/VehicleSelector';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { theme } from '@/constants/theme';
import type { VehicleType } from '@/types/models';
import type { LearnerCode } from '@/types/assessments';

const examCodeLabels: Record<LearnerCode, string> = {
  1: 'Motorcycles · Learner Code 1',
  2: 'Light vehicles · Learner Code 2 · Code B objective',
  3: 'Heavy vehicles · Learner Code 3 · Code C family',
};
const learnerCode = (vehicle: VehicleType): LearnerCode => vehicle === 'code1' ? 1 : vehicle === 'code8' ? 2 : 3;

export default function ExaminationHome() {
  const router = useRouter();
  const params = useLocalSearchParams<{ paperId?: string; paperVersion?: string; code?: string }>();
  const returned = getExamPreparation(params.paperId, params.paperVersion, params.code);
  const [target, setTarget] = useState<VehicleType | null>(() => returned ? returned.learnerCode === 1 ? 'code1' : returned.learnerCode === 2 ? 'code8' : 'code10' : null);
  const [preparedPaper, setPreparedPaper] = useState<ExamCatalogueEntry | null>(() => returned?.paper ?? null);
  const [restartId, setRestartId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const attempts = useAppStore(state => state.mockAttempts);
  const history = useAppStore(state => state.mockHistory);
  const start = useAppStore(state => state.startExam);
  const abandon = useAppStore(state => state.abandonExam);
  const code = target ? learnerCode(target) : null;
  const preparation = preparedPaper && code ? getExamPreparation(preparedPaper.id, preparedPaper.version, code) : undefined;
  const savedPaper = preparation ? attempts[examKey(preparation.paper.id, preparation.paper.version)] : undefined;
  const open = (id: string, version: string, paper?: ExamCatalogueEntry) => {
    if (!code) return;
    try {
      const attemptId = start(id, version, code);
      setError(null);
      router.push({ pathname: '/exams/[id]', params: { id: attemptId, ...(paper ? { paperId: paper.id, paperVersion: paper.version } : {}) } });
    } catch (error) { setError(error instanceof Error ? error.message : 'This examination is unavailable.'); }
  };
  const demo = code === 3 && __DEV__ ? { id: 'hmv-test-01-demo', version: '1' } : examDemonstration;
  return <Screen scroll>
    <SectionHeading title="Test — Mock Examination" icon="mock-test" />
    <Text style={styles.body}>Take a complete paper whenever you feel ready. Exams have no XP, stars, streak credit or learning-level requirements.</Text>
    <Card>
      <Text accessibilityRole="header" style={styles.heading}>Choose your examination code</Text>
      <Text style={styles.body}>This choice applies to your examination. Your saved learning preference and unfinished Quick Play stay unchanged.</Text>
      <VehicleSelector value={target} onChange={value => { setTarget(value); setPreparedPaper(null); setRestartId(null); setError(null); }} label="Examination vehicle class" />
      {code ? <Text style={styles.body}>{examCodeLabels[code]}</Text> : <Text style={styles.body}>Select a vehicle class to see its papers.</Text>}
    </Card>
    {error && <Text accessibilityRole="alert" style={styles.body}>{error}</Text>}
    {code && (preparation ? <Card>
      <SectionHeading title={`Before Test ${preparation.paper.paperNumber}`} icon="mock-test" />
      <Text style={styles.heading}>{preparation.paper.title}</Text>
      <Text style={styles.body}>{preparation.paper.set!.questions.length} questions · {Math.round(preparation.paper.set!.configuration.durationSeconds! / 60)} minutes</Text>
      <Text style={styles.body}>{savedPaper
        ? `You can try the ${preparation.demonstration.questions.length}-question untimed demonstration or resume your saved paper. Your original examination deadline continues during the demonstration.`
        : `You can try the ${preparation.demonstration.questions.length}-question untimed demonstration first, or start the full paper when ready. The examination timer starts only when you start the full paper.`}</Text>
      <Text style={styles.body}>The demonstration lets you practise navigation, change answers and submit. It does not answer or complete questions in the full paper.</Text>
      {preparation.paper.status === 'development-preview' && <Text style={styles.notice}>Provisional source answers and section targets. Review is required before deployment; this is not a verified pass result.</Text>}
      <Button title={`Try Test ${preparation.paper.paperNumber} demonstration`} variant="outline"
        onPress={() => open(preparation.demonstration.id, preparation.demonstration.version, preparation.paper)} />
      <Button title={`${savedPaper ? 'Resume' : 'Start'} Test ${preparation.paper.paperNumber}`} style={styles.spaced} onPress={() => open(preparation.paper.id, preparation.paper.version)} />
      <Button title="Choose another paper" variant="outline" style={styles.spaced} onPress={() => { setPreparedPaper(null); setError(null); }} />
    </Card> : <>
      <Card>
        <SectionHeading title="Try the examination interface" icon="learn" />
        <Text style={styles.body}>Four untimed questions introduce navigation, answer changes and submission. Demonstration activity is not saved in examination or practice history.</Text>
        {code === 3 && __DEV__ && <Text style={styles.notice}>The source demonstration uses provisional answers awaiting review.</Text>}
        <Button title="Start examination demonstration" onPress={() => open(demo.id, demo.version)} />
      </Card>
      {examCatalogue.filter(entry => entry.learnerCodes.includes(code)).map(entry => {
        const active = attempts[examKey(entry.id, entry.version)];
        return <Card key={examKey(entry.id, entry.version)}>
          <Text accessibilityRole="header" style={styles.heading}>{entry.title}</Text>
          {entry.questionCount !== undefined && <Text style={styles.body}>{entry.questionCount} questions · {Math.round(entry.durationSeconds! / 60)} minutes · {examCodeLabels[code]}</Text>}
          <Text style={styles.body}>{entry.description}</Text>
          {entry.status === 'development-preview' && <Text style={styles.notice}>Development preview: provisional answers and section targets. This is not a verified pass result or an official test paper.</Text>}
          {active && <Text style={styles.body}>{active.answers.filter(answer => answer !== null).length}/{active.answers.length} answered. Your original deadline continues while away.</Text>}
          <Button title={entry.set ? active ? `Resume Test ${entry.paperNumber}` : `Open Test ${entry.paperNumber}` : `Test ${entry.paperNumber} — ${entry.status === 'source-pending' ? 'Not yet added' : 'Review pending'}`}
            disabled={!entry.set} onPress={() => active ? open(entry.id, entry.version) : setPreparedPaper(entry)} />
          {active && <Button title={`Restart Test ${entry.paperNumber}`} variant="outline" style={styles.spaced} onPress={() => setRestartId(active.id)} />}
          {active && restartId === active.id && <>
            <Text style={styles.body}>Discard the saved answers for this paper and return to preparation? A new deadline begins when you start the full paper.</Text>
            <Button title="Discard this examination and restart" onPress={() => { abandon(active.id); setRestartId(null); setPreparedPaper(entry); }} />
            <Button title="Keep saved examination" variant="outline" onPress={() => setRestartId(null)} />
          </>}
        </Card>;
      })}
      <SectionHeading title="Examination history" icon="results" />
      {history.filter(result => result.attempt.learnerCode === code && (__DEV__ || result.attempt.set.publication !== 'development-preview')).length === 0 && <Text style={styles.body}>No completed papers for this code yet.</Text>}
      {history.filter(result => result.attempt.learnerCode === code && (__DEV__ || result.attempt.set.publication !== 'development-preview')).slice(0, 10).map(result => <Card key={result.id}>
        <Text style={styles.heading}>{result.attempt.set.title}</Text>
        <Text style={styles.body}>{result.outcome === 'provisional' ? 'Provisional comparison' : result.outcome === 'passed' ? 'Paper target reached' : 'Paper target not reached'} · {new Date(result.finalizedAt).toLocaleDateString()}</Text>
        <Button title={`Review paper result ${new Date(result.finalizedAt).toLocaleTimeString()}`} variant="outline" onPress={() => router.push({ pathname: '/exams/results', params: { id: result.id } })} />
      </Card>)}
    </>)}
    <Button title="Return to Practice" variant="outline" onPress={() => router.replace('/(tabs)/practice')} />
  </Screen>;
}
const styles = StyleSheet.create({ heading: { fontSize: 20, fontWeight: '700', color: theme.colors.text, marginBottom: 8 },
  body: { fontSize: 15, lineHeight: 23, color: theme.colors.muted, marginBottom: 10 },
  notice: { fontSize: 15, lineHeight: 23, color: '#92400e', marginBottom: 12 }, spaced: { marginTop: 10 } });
