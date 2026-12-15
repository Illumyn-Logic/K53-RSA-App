import { fireEvent, render, screen } from '@testing-library/react-native';
import HomeScreen from '@/app/(tabs)/home';
import ProfileScreen from '@/app/(tabs)/profile';
import PracticeScreen from '@/app/(tabs)/practice';
import TabsLayout, { unstable_settings } from '@/app/(tabs)/_layout';
import DriversPreview from '@/app/drivers-preview';
import StudyCategoryScreen from '@/app/study/[id]';
import { BadgeGallery } from '@/components/BadgeGallery';
import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';
import { questionBank } from '@/utils/testEngine';
import { DAILY_MIN_ANSWERS } from '@/utils/dailyActivity';

const mockRouter = { push: jest.fn(), replace: jest.fn(), dismissTo: jest.fn() };
let mockParams: { id?: string; category?: string; daily?: string } = {};
jest.mock('expo-router', () => {
  const { Text, View } = jest.requireActual('react-native');
  const Tabs = ({ children }: { children: React.ReactNode }) => <View>{children}</View>;
  Tabs.Screen = function TabScreen({ name, options }: { name: string; options: { title: string } }) {
    return <Text testID="tab" accessibilityLabel={name}>{options.title}</Text>;
  };
  return {
    Tabs, useRouter: () => mockRouter, useLocalSearchParams: () => mockParams,
    useFocusEffect: (effect: () => void) => jest.requireActual('react').useEffect(effect, [effect]),
  };
});
jest.mock('@expo/vector-icons/Ionicons', () => () => null);
jest.mock('@/components/ui/Screen', () => ({
  Screen: ({ children }: { children: React.ReactNode }) => {
    const { View } = jest.requireActual('react-native');
    return <View>{children}</View>;
  },
}));
jest.mock('@/components/ExternalLink', () => ({ ExternalLink: ({ children }: { children: React.ReactNode }) => {
  const { Text } = jest.requireActual('react-native');
  return <Text>{children}</Text>;
} }));

beforeEach(() => {
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true });
  mockParams = {};
});

test('five tabs put Home centrally and retain the study route', async () => {
  await render(<TabsLayout />);
  expect(screen.getAllByTestId('tab').map((tab) => tab.props.children)).toEqual(['Learn', 'Practice', 'Home', 'Progress', 'Profile']);
  expect(screen.getByText('Learn').props.accessibilityLabel).toBe('study');
  expect(unstable_settings.initialRouteName).toBe('home');
});

test('opening Home or daily setup never awards XP or replaces unfinished practice', async () => {
  const id = useAppStore.getState().startTest('all', questionBank.slice(0, 6));
  await render(<HomeScreen />);
  await fireEvent.press(screen.getByText('Start daily Quick Play'));
  expect(mockRouter.push).toHaveBeenCalledWith({ pathname: '/(tabs)/practice', params: { category: 'all', daily: '1' } });
  expect(useAppStore.getState().gamification.xp).toBe(0);
  expect(useAppStore.getState().currentTest?.id).toBe(id);
  expect(screen.getByRole('button', { name: 'Drivers — Coming soon', disabled: true })).toBeTruthy();
}, 10000);

test('daily setup defaults to five mixed questions and requires replacement confirmation', async () => {
  const saved = useAppStore.getState().startTest('all', questionBank.slice(0, 8));
  mockParams = { category: 'all', daily: '1' };
  await render(<PracticeScreen />);
  expect(screen.getByRole('button', { name: 'Mock examinations — Coming soon', disabled: true })).toBeTruthy();
  await fireEvent.press(screen.getByText('Start a new practice set'));
  expect(useAppStore.getState().currentTest?.id).toBe(saved);
  await fireEvent.press(screen.getByText('Keep saved practice'));
  expect(useAppStore.getState().currentTest?.id).toBe(saved);
  await fireEvent.press(screen.getByText('Start a new practice set'));
  await fireEvent.press(screen.getByText('Discard unfinished practice and start'));
  expect(useAppStore.getState().currentTest?.questions).toHaveLength(DAILY_MIN_ANSWERS);
  expect(useAppStore.getState().currentTest?.category).toBe('all');
  expect(useAppStore.getState().gamification.xp).toBe(0);
});

test('controls browse every class and open motorcycle content without changing saved preferences', async () => {
  mockParams = { id: 'vehicle_controls' };
  await render(<StudyCategoryScreen />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Motorcycle' }));
  await fireEvent.press(screen.getByText('Open motorcycle controls and modules'));
  expect(mockRouter.push).toHaveBeenLastCalledWith('/motorcycle');
  expect(useAppStore.getState().selectedVehicleType).toBe('code8');
  await fireEvent.press(screen.getByRole('radio', { name: 'Heavy motor vehicle' }));
  expect(screen.getByText('Heavy motor vehicle controls')).toBeTruthy();
  expect(useAppStore.getState().selectedVehicleType).toBe('code8');
});

test('Driver Preview requires a vehicle and isolates class-specific previews from all saved progress', async () => {
  useAppStore.getState().startTest('all', questionBank.slice(0, 5));
  const before = normalizeSavedState(useAppStore.getState());
  await render(<DriversPreview />);
  expect(screen.queryByText('Pre-trip inspection')).toBeNull();
  await fireEvent.press(screen.getByRole('radio', { name: 'Motorcycle' }));
  expect(screen.getByText('Pre-trip inspection')).toBeTruthy();
  expect(screen.queryByText('Alley docking')).toBeNull();
  expect(screen.queryByText('Parallel parking')).toBeNull();
  await fireEvent.press(screen.getByRole('radio', { name: 'Light motor vehicle' }));
  expect(screen.getByText('Parallel parking')).toBeTruthy();
  await fireEvent.press(screen.getByRole('radio', { name: 'Heavy motor vehicle' }));
  expect(screen.getByText('Alley docking')).toBeTruthy();
  expect(screen.queryByText('Parallel parking')).toBeNull();
  expect(screen.getByText('Sample report — illustrative only')).toBeTruthy();
  expect(normalizeSavedState(useAppStore.getState())).toEqual(before);
});

test('Profile changes the primary vehicle while preserving saved attempt and historical badge IDs', async () => {
  const id = useAppStore.getState().startTest('all', questionBank.slice(0, 5));
  useAppStore.setState({ gamification: { xp: 200, streak: 3, badges: ['Streak 3'], lastActiveDate: '2026-12-13' } });
  await render(<ProfileScreen />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Heavy motor vehicle' }));
  expect(useAppStore.getState().selectedVehicleType).toBe('code10');
  expect(screen.getByText('Heavy motor vehicle · Learner Code 3')).toBeTruthy();
  expect(useAppStore.getState().currentTest?.id).toBe(id);
  expect(useAppStore.getState().currentTest?.vehicleType).toBe('code8');
  expect(useAppStore.getState().gamification.badges).toEqual(['Streak 3']);
});

test('badge artwork distinguishes earned, locked and future concepts without inventing awards', async () => {
  await render(<BadgeGallery earned={['Streak 3']} />);
  expect(screen.getByLabelText(/^Daily Practice\. Earned: Streak 3\./)).toBeTruthy();
  expect(screen.getByLabelText(/^Consistent Learner\. Locked\./)).toBeTruthy();
  expect(screen.getByLabelText(/^Mock Passed\. Unavailable\./)).toBeTruthy();
  expect(screen.getByLabelText(/^Road Ready\. Proposed\./)).toBeTruthy();
  expect(useAppStore.getState().gamification.badges).toEqual([]);
});
