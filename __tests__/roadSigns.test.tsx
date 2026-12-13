import { fireEvent, render, screen } from '@testing-library/react-native';
import { RoadSignReader, RoadSignsCourse } from '@/components/study/RoadSignsCourse';
import { RoadRuleLessonReader } from '@/components/study/RoadRulesCourse';
import { filterRoadSigns, getRoadSign, getSignImage, getSignSections, roadSigns, signFamilies } from '@/data/roadSigns';
import review from '@/data/signReview.json';
import source from '@/data/101/signs.json';
import { signAssetProvenance } from '@/data/signAssets.generated';
import { roadRuleLessons } from '@/data/roadRules';
import { isQuestion, questionBank } from '@/utils/testEngine';
import { normalizeSavedState } from '@/utils/persistedState';
import { useAppStore } from '@/store/useAppStore';
import TestScreen from '@/app/test/[id]';
import ResultsScreen from '@/app/test/results';

const mockRouter = { push: jest.fn(), replace: jest.fn(), dismissTo: jest.fn() };
let mockParams: { id?: string } = {};
jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
  useFocusEffect: (effect: () => void) => jest.requireActual('react').useEffect(effect, [effect]),
}));
jest.mock('@expo/vector-icons/Ionicons', () => () => null);
jest.mock('@/components/ui/Screen', () => ({
  Screen: ({ children }: { children: React.ReactNode }) => {
    const { View } = jest.requireActual('react-native');
    return <View>{children}</View>;
  },
}));
jest.mock('@/components/ExternalLink', () => ({
  ExternalLink: ({ children, href }: { children: React.ReactNode; href: string }) => {
    const { Text } = jest.requireActual('react-native');
    return <Text accessibilityRole="link" testID={href}>{children}</Text>;
  },
}));

beforeEach(() => {
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true });
  mockParams = {};
});

test('published signs have bundled artwork, descriptions, source references and valid lesson links', () => {
  expect(new Set(roadSigns.map((sign) => sign.id)).size).toBe(roadSigns.length);
  expect(signAssetProvenance.map((item) => item.id)).toEqual(roadSigns.map((sign) => sign.id));
  for (const sign of roadSigns) {
    expect(signFamilies.some((family) => family.id === sign.family)).toBe(true);
    expect(getSignImage(sign.id)).toBeDefined();
    expect(sign.appearance.length).toBeGreaterThan(10);
    expect(sign.action.length).toBeGreaterThan(10);
    expect(sign.reference.length).toBeGreaterThan(0);
    if (sign.ruleId) expect(roadRuleLessons.some((lesson) => lesson.id === sign.ruleId)).toBe(true);
  }
  for (const lesson of roadRuleLessons) {
    expect((lesson.signIds ?? []).every((id) => !!getRoadSign(id))).toBe(true);
  }
  expect(roadSigns).toHaveLength(956);
  expect(getRoadSign('S13')).toBeUndefined(); // Withdrawn face is retained only in the raw archive.
  expect(review.publishedIds).toEqual(roadSigns.map(sign => sign.id));
  const accounted = [...review.publishedIds, ...review.withheld.map(sign => sign.id)];
  expect(new Set(accounted).size).toBe(source.length);
  expect(accounted).toHaveLength(source.length);
  expect(new Set(accounted)).toEqual(new Set(source.map(sign => sign.id)));
  expect(review.withheld.every(sign => sign.reason.length > 20)).toBe(true);
});

test('sign search combines family, code and meaning without exposing unpublished source entries', () => {
  expect(filterRoadSigns('  r201  ').map((sign) => sign.id)).toEqual(expect.arrayContaining(['R201', 'TR201', 'R201-511', 'TR201-RB_RE']));
  expect(filterRoadSigns('r201', 'regulatory').map((sign) => sign.id)).toEqual(['R201']);
  expect(filterRoadSigns('children', 'warning').map((sign) => sign.id)).toEqual(['W308']);
  expect(filterRoadSigns('children', 'regulatory').map(sign => sign.id)).toEqual(['R403']);
  expect(filterRoadSigns('anything', 'unknown')).toEqual([]);
  expect(filterRoadSigns(' ').length).toBe(roadSigns.length);
  expect(getSignSections('regulatory')).toContain('Supplementary restriction plates');
  expect(filterRoadSigns('night', 'regulatory', 'Supplementary restriction plates').map(sign => sign.id)).toContain('(R)512');
  expect(filterRoadSigns('R1', 'regulatory', 'Reserved lanes and parking')).toEqual([]);
});

// Exercises the real FlatList and multiple filter-driven native renders.
test('the library filters by family and query, recovers from no matches and opens a sign', async () => {
  await render(<RoadSignsCourse />);
  expect(screen.getByRole('radio', { name: 'All', checked: true })).toBeTruthy();
  await fireEvent.press(screen.getByRole('radio', { name: 'Warning' }));
  await fireEvent.changeText(screen.getByLabelText('Search road signs'), 'children');
  await fireEvent.press(screen.getByRole('button', { name: 'Learn Children ahead, W308' }));
  expect(mockRouter.push).toHaveBeenLastCalledWith({ pathname: '/study/road_signs/[signId]', params: { signId: 'W308' } });
  await fireEvent.changeText(screen.getByLabelText('Search road signs'), 'zzzzzzz');
  expect(screen.getByText('No matching signs')).toBeTruthy();
  await fireEvent.press(screen.getByText('Show all signs'));
  expect(screen.getByRole('radio', { name: 'All', checked: true })).toBeTruthy();
  expect(screen.getByLabelText('Search road signs').props.value).toBe('');
  await fireEvent.press(screen.getByText('Practise road signs'));
  expect(mockRouter.dismissTo).toHaveBeenLastCalledWith({ pathname: '/(tabs)/practice', params: { category: 'road_signs' } });
}, 10000);

test('sign details show local artwork and driver action, link to the rule, and recover from invalid IDs', async () => {
  const view = await render(<RoadSignReader signId="R201" />);
  const sign = getRoadSign('R201')!;
  expect(screen.getByLabelText(sign.appearance).props.source).toEqual(getSignImage('R201'));
  expect(screen.getByText(sign.action)).toBeTruthy();
  await fireEvent.press(screen.getByText('Study the related road rule'));
  expect(mockRouter.push).toHaveBeenLastCalledWith({ pathname: '/study/road_rules/[lessonId]', params: { lessonId: 'speed-limits' } });
  await fireEvent.press(screen.getByText('Next in library: Height limit'));
  expect(mockRouter.replace).toHaveBeenLastCalledWith({ pathname: '/study/road_signs/[signId]', params: { signId: 'R204' } });
  await view.rerender(<RoadSignReader signId="S13" />);
  expect(screen.getByText('Sign not found')).toBeTruthy();
  await fireEvent.press(screen.getByText('Back to road signs'));
  expect(mockRouter.dismissTo).toHaveBeenLastCalledWith('/study/road_signs');
});

test('road-rule lessons open their related illustrations', async () => {
  await render(<RoadRuleLessonReader lessonId="speed-limits" />);
  await fireEvent.press(screen.getByRole('button', { name: 'Learn Maximum speed, R201' }));
  expect(mockRouter.push).toHaveBeenLastCalledWith({ pathname: '/study/road_signs/[signId]', params: { signId: 'R201' } });
});

test('only published local sign references are accepted in saved practice questions', () => {
  const illustrated = questionBank.find((question) => question.signId)!;
  expect(isQuestion(illustrated)).toBe(true);
  expect(isQuestion({ ...illustrated, signId: '../../private-image' })).toBe(false);
  expect(isQuestion({ ...illustrated, signId: 'S13' })).toBe(false);
  expect(isQuestion({ ...illustrated, signId: 42 })).toBe(false);
  expect(isQuestion({ ...illustrated, category: 'road_rules' })).toBe(false);
  expect(isQuestion(questionBank[0])).toBe(true);
});

// Includes three native renders and a complete save/restore/submit cycle.
test('illustrated answers survive saving and restoration and remain visible in results', async () => {
  const question = questionBank.find((item) => item.id === 'sign-R1')!;
  const sign = getRoadSign(question.signId)!;
  const id = useAppStore.getState().startTest('road_signs', [question]);
  mockParams = { id };
  const view = await render(<TestScreen />);
  expect(screen.getByLabelText(sign.appearance)).toBeTruthy();
  expect(screen.queryByText(sign.meaning)).toBeNull();
  await fireEvent.press(screen.getByRole('radio', { name: 'A. ' + question.options[0] }));
  await fireEvent.press(screen.getByText('Save and exit'));
  await view.unmount();
  const restored = normalizeSavedState(JSON.parse(JSON.stringify(useAppStore.getState())));
  useAppStore.setState(restored);
  expect(useAppStore.getState().currentTest?.questions[0].signId).toBe('R1');
  const resumed = await render(<TestScreen />);
  expect(screen.getByLabelText(sign.appearance)).toBeTruthy();
  expect(screen.getByText(question.explanation)).toBeTruthy();
  await fireEvent.press(screen.getByText('Submit practice'));
  await resumed.unmount();
  await render(<ResultsScreen />);
  expect(screen.getByLabelText(sign.appearance)).toBeTruthy();
  expect(screen.getByText('Correct answer: ' + question.options[0])).toBeTruthy();
  expect(useAppStore.getState().testHistory[0].score).toBe(100);
}, 10000);

test('group filters reset when changing family and special-character IDs open detail pages', async () => {
  await render(<RoadSignsCourse />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Regulatory' }));
  await fireEvent.press(screen.getByRole('radio', { name: 'Supplementary restriction plates' }));
  await fireEvent.changeText(screen.getByLabelText('Search road signs'), '(R)512');
  await fireEvent.press(screen.getByRole('button', { name: 'Learn Night-time condition, (R)512' }));
  expect(mockRouter.push).toHaveBeenLastCalledWith({ pathname: '/study/road_signs/[signId]', params: { signId: '(R)512' } });
  await fireEvent.press(screen.getByRole('radio', { name: 'Combined signs' }));
  await fireEvent.changeText(screen.getByLabelText('Search road signs'), 'W202+IN11.1');
  expect(screen.getByRole('button', { name: 'Learn Right curve with recommended speed, W202+IN11.1' })).toBeTruthy();
}, 10000);

test('arrow faces and questions describe direction rather than pretending a whole face is one phase', () => {
  expect(getRoadSign('S2')?.meaning).toContain('only right');
  expect(getRoadSign('S3')?.meaning).toContain('only left');
  expect(getRoadSign('S4')?.meaning).toContain('only straight ahead');
  expect(questionBank.find(q => q.id === 'sign-S2')).toBeUndefined();
  expect(questionBank.find(q => q.id === 'sign-S3')).toBeUndefined();
  expect(questionBank.find(q => q.id === 'sign-S2-direction')?.question).toContain('green arrow');
  expect(questionBank.every(isQuestion)).toBe(true);
  expect(new Set(questionBank.map(q => q.id)).size).toBe(questionBank.length);
  expect(questionBank.filter(q => q.signId)).toHaveLength(84);
});

test.each([
  ['S2', 'top red', 1], ['S3', 'middle amber', 2],
] as const)('a saved legacy %s question retains its answers and renders its actual single phase', async (signId, lamp, answer) => {
  const question = { id: 'sign-' + signId, category: 'road_signs', signId, question: 'Legacy saved signal question', options: ['A', 'B', 'C', 'D'], correctAnswer: answer, explanation: 'The saved phase requires the corresponding response.' };
  const id = useAppStore.getState().startTest('road_signs', [question]);
  useAppStore.getState().answerQuestion(0, answer);
  useAppStore.setState(normalizeSavedState(JSON.parse(JSON.stringify(useAppStore.getState()))));
  mockParams = { id };
  const view = await render(<TestScreen />);
  expect(screen.getByLabelText(`A traffic signal with only its ${lamp} lamp illuminated.`)).toBeTruthy();
  expect(useAppStore.getState().currentTest?.answers).toEqual([answer]);
  await fireEvent.press(screen.getByText('Submit practice'));
  await view.unmount();
  await render(<ResultsScreen />);
  expect(screen.getByLabelText(`A traffic signal with only its ${lamp} lamp illuminated.`)).toBeTruthy();
  expect(useAppStore.getState().testHistory[0].score).toBe(100);
}, 10000);
