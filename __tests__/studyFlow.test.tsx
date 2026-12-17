import { act, fireEvent, render, screen } from '@testing-library/react-native';
import HomeScreen from '@/app/(tabs)/home';
import StudyScreen from '@/app/(tabs)/study';
import StudyCategoryScreen from '@/app/study/[id]';
import PracticeScreen from '@/app/(tabs)/practice';
import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { questionBank } from '@/utils/testEngine';

const mockRouter = { push: jest.fn(), replace: jest.fn(), dismissTo: jest.fn() };
let mockParams: { id?: string; category?: string } = {};
jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  useLocalSearchParams: () => mockParams,
  useFocusEffect: (effect: () => void) => jest.requireActual('react').useEffect(effect, [effect]),
}));
jest.mock('@expo/vector-icons/Ionicons', () => () => null);
jest.mock('@/components/ExternalLink', () => ({
  ExternalLink: ({ children }: { children: React.ReactNode }) => {
    const { Text } = jest.requireActual('react-native');
    return <Text>{children}</Text>;
  },
}));
jest.mock('@/components/ui/Screen', () => ({
  Screen: ({ children }: { children: React.ReactNode }) => {
    const { View } = jest.requireActual('react-native');
    return <View>{children}</View>;
  },
}));

beforeEach(() => {
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true });
  mockParams = {};
});

test('Study defaults to light vehicles, orders the path and distinguishes untouched topics', async () => {
  await render(<StudyScreen />);
  expect(screen.getByRole('radio', { name: 'Light motor vehicle', checked: true })).toBeTruthy();
  expect(screen.getByText('Learner Code 2 · Code 8 / B')).toBeTruthy();
  const topics = screen.getAllByRole('button', { name: /^Step [123]:/ });
  expect(topics.map((topic) => topic.props.accessibilityLabel)).toEqual([
    expect.stringContaining('Step 1: Road Signs, Signals & Markings.'),
    expect.stringContaining('Step 2: Rules of the Road.'),
    expect.stringContaining('Step 3: Vehicle Controls.'),
  ]);
  expect(screen.getAllByText('Not practised yet')).toHaveLength(3);
  expect(screen.queryByText('0% practice score')).toBeNull();
  expect(screen.queryByText('Open motorcycle modules')).toBeNull();
});

test('Home reflects the saved vehicle route and pathways leave preferences intact', async () => {
  await render(<HomeScreen />);
  expect(screen.getByText('Light motor vehicle · Learner Code 2')).toBeTruthy();
  expect(screen.queryByText('Motorcycle path')).toBeNull();
  await fireEvent.press(screen.getByText('Open your study path'));
  expect(mockRouter.push).toHaveBeenCalledWith('/(tabs)/study');
  await act(() => { useAppStore.getState().setVehicleType('code1'); });
  expect(screen.getByText('Motorcycle · Learner Code 1')).toBeTruthy();
  expect(screen.getByText('Drivers Preview')).toBeTruthy();
  await fireEvent.press(screen.getByText('Explore Driver Preview'));
  expect(mockRouter.push).toHaveBeenLastCalledWith('/drivers-preview');
  expect(useAppStore.getState().selectedVehicleType).toBe('code1');
});

test('changing the study route persists the preference without replacing saved practice', async () => {
  const id = useAppStore.getState().startTest('all', questionBank);
  await render(<StudyScreen />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Heavy motor vehicle' }));
  expect(useAppStore.getState().selectedVehicleType).toBe('code10');
  expect(screen.getByText('Learner Code 3 · Driving code depends on vehicle')).toBeTruthy();
  expect(useAppStore.getState().currentTest?.id).toBe(id);
  expect(useAppStore.getState().currentTest?.vehicleType).toBe('code8');
  await fireEvent.press(screen.getByRole('radio', { name: 'Motorcycle' }));
  await fireEvent.press(screen.getByText('Open motorcycle modules'));
  expect(mockRouter.push).toHaveBeenCalledWith('/motorcycle');
});

test('the recommendation and topic cards open the matching study notes', async () => {
  await render(<StudyScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'Study Road Signs, Signals & Markings' }));
  expect(mockRouter.push).toHaveBeenLastCalledWith({ pathname: '/study/[id]', params: { id: 'road_signs' } });
  await fireEvent.press(screen.getByRole('button', { name: /^Step 2: Rules of the Road\./ }));
  expect(mockRouter.push).toHaveBeenLastCalledWith({ pathname: '/study/[id]', params: { id: 'road_rules' } });
});

test('the sign library shows illustrated entries and hands off the same topic to practice', async () => {
  mockParams = { id: 'road_signs' };
  await render(<StudyCategoryScreen />);
  expect(screen.getByText('No entry')).toBeTruthy();
  await fireEvent.press(screen.getByText('Back to Study'));
  expect(mockRouter.dismissTo).toHaveBeenLastCalledWith('/(tabs)/study');
  await fireEvent.press(screen.getByText('Practise road signs'));
  expect(mockRouter.dismissTo).toHaveBeenLastCalledWith({ pathname: '/(tabs)/practice', params: { category: 'road_signs' } });
});

test('practice opened from a study topic starts with that topic’s questions', async () => {
  mockParams = { category: 'road_signs' };
  await render(<PracticeScreen />);
  expect(screen.getByText('10 questions available for this set. Every set keeps the same 30-minute deadline, including time away.')).toBeTruthy();
  await fireEvent.press(screen.getByText('Start Road Signs practice'));
  expect(useAppStore.getState().currentTest?.category).toBe('road_signs');
  expect(useAppStore.getState().currentTest?.questions).toHaveLength(10);
  expect(useAppStore.getState().currentTest?.questions.every((question) => question.category === 'road_signs')).toBe(true);
});

test('an already-mounted practice screen accepts a new topic and ignores unknown categories safely', async () => {
  const id = useAppStore.getState().startTest('all', questionBank);
  const view = await render(<PracticeScreen />);
  mockParams = { category: 'vehicle_controls' };
  await view.rerender(<PracticeScreen />);
  expect(screen.getByText('2 questions available for this set. Every set keeps the same 30-minute deadline, including time away.')).toBeTruthy();
  expect(useAppStore.getState().currentTest?.id).toBe(id);
  mockParams = { category: 'unknown-topic' };
  await view.rerender(<PracticeScreen />);
  expect(screen.getByText('Guided Quick Play')).toBeTruthy();
  expect(useAppStore.getState().currentTest?.id).toBe(id);
});
