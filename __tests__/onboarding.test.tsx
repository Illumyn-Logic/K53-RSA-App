import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo, BackHandler } from 'react-native';

import OnboardingScreen from '@/app/(onboarding)';
import { useAppStore } from '@/store/useAppStore';
import { normalizeSavedState } from '@/utils/persistedState';

jest.mock('expo-router', () => ({
  Redirect: ({ href }: { href: string }) => {
    const { Text } = jest.requireActual('react-native');
    return <Text testID="redirect">{href}</Text>;
  },
}));
jest.mock('@expo/vector-icons/Ionicons', () => () => null);
jest.mock('@/components/ui/Screen', () => ({
  Screen: ({ children }: { children: React.ReactNode }) => {
    const { View } = jest.requireActual('react-native');
    return <View>{children}</View>;
  },
}));

beforeEach(() => {
  useAppStore.setState({ ...normalizeSavedState(null), hasHydrated: true });
  jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => {});
});

afterEach(() => { jest.restoreAllMocks(); });

test('first launch starts with an introduction without changing saved setup', async () => {
  await render(<OnboardingScreen />);
  expect(screen.getByRole('header', { name: 'Your road to confidence starts here.' })).toBeTruthy();
  expect(screen.getByLabelText('Introduction, step 1 of 3')).toBeTruthy();
  expect(screen.queryByText('Choose your journey')).toBeNull();
  expect(useAppStore.getState().onboardingCompleted).toBe(false);
  expect(useAppStore.getState().userProfile).toBeNull();
});

test('next and back lead through the introduction before journey selection', async () => {
  await render(<OnboardingScreen />);
  await fireEvent.press(screen.getByRole('button', { name: 'Get started' }));
  expect(screen.getByLabelText('Introduction, step 2 of 3')).toBeTruthy();
  await fireEvent.press(screen.getByRole('button', { name: 'Previous introduction step' }));
  expect(screen.getByLabelText('Introduction, step 1 of 3')).toBeTruthy();
  await fireEvent.press(screen.getByText('Get started'));
  await fireEvent.press(screen.getByText('Next'));
  expect(screen.getByText('No account needed. Progress is saved on this device.')).toBeTruthy();
  await fireEvent.press(screen.getByText('Choose my journey'));
  expect(screen.getByText('Choose your journey')).toBeTruthy();
  expect(screen.getByText('Frequently asked questions')).toBeTruthy();
  expect(screen.getByText('Suggested learning path')).toBeTruthy();
  expect(useAppStore.getState().onboardingCompleted).toBe(false);
  expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith(expect.stringContaining('step 3 of 3'));
});

test.each([0, 1, 2])('skip from introduction step %i keeps journey selection required', async (step) => {
  await render(<OnboardingScreen />);
  if (step > 0) await fireEvent.press(screen.getByText('Get started'));
  if (step > 1) await fireEvent.press(screen.getByText('Next'));
  await fireEvent.press(screen.getByRole('button', { name: 'Skip intro' }));
  expect(screen.getByText('Choose your journey')).toBeTruthy();
  expect(useAppStore.getState().onboardingCompleted).toBe(false);
  expect(useAppStore.getState().userProfile).toBeNull();
});

test('going back from the journey preserves the chosen learner profile', async () => {
  await render(<OnboardingScreen />);
  await fireEvent.press(screen.getByText('Skip intro'));
  await fireEvent.press(screen.getByText('Learner’s Licence'));
  await fireEvent.press(screen.getByText('← Back to introduction'));
  expect(screen.getByLabelText('Introduction, step 3 of 3')).toBeTruthy();
  await fireEvent.press(screen.getByText('Choose my journey'));
  expect(screen.getByRole('radio', { selected: true })).toBeTruthy();
  expect(useAppStore.getState().userProfile).toBe('learner');
  expect(useAppStore.getState().onboardingCompleted).toBe(false);
});

test('only the final learning action completes setup and redirects home', async () => {
  await render(<OnboardingScreen />);
  await fireEvent.press(screen.getByText('Skip intro'));
  expect(screen.getByRole('radio', { disabled: true })).toBeTruthy();
  expect(screen.getByRole('radio', { name: 'Light motor vehicle', checked: true })).toBeTruthy();
  await fireEvent.press(screen.getByText('Continue to learning'));
  expect(useAppStore.getState().userProfile).toBe('learner');
  expect(useAppStore.getState().onboardingCompleted).toBe(true);
  expect(screen.getByTestId('redirect')).toHaveTextContent('/(tabs)/home');
});

test('journey selection saves a chosen learner route and lets FAQ answers expand or collapse', async () => {
  await render(<OnboardingScreen />);
  await fireEvent.press(screen.getByText('Skip intro'));
  await fireEvent.press(screen.getByRole('radio', { name: 'Motorcycle' }));
  expect(useAppStore.getState().selectedVehicleType).toBe('code1');
  expect(screen.getByRole('radio', { name: 'Motorcycle', checked: true })).toBeTruthy();

  const categoryQuestion = screen.getByRole('button', { name: 'How many licence categories are available and what are the age requirements?' });
  await fireEvent.press(categoryQuestion);
  expect(screen.getByText(/Code 1: motorcycle\/tricycle\/quadrucycle/)).toBeTruthy();
  await fireEvent.press(categoryQuestion);
  expect(screen.queryByText(/Code 1: motorcycle\/tricycle\/quadrucycle/)).toBeNull();
});

test('returning learners bypass the introduction even when opening its route', async () => {
  useAppStore.setState({ onboardingCompleted: true, userProfile: 'learner' });
  await render(<OnboardingScreen />);
  expect(screen.getByTestId('redirect')).toHaveTextContent('/(tabs)/home');
  expect(screen.queryByText('Get started')).toBeNull();
});

test('older completed installations keep their recovered learner profile and bypass the introduction', async () => {
  useAppStore.setState(normalizeSavedState({ onboardingCompleted: true }));
  await render(<OnboardingScreen />);
  expect(useAppStore.getState().userProfile).toBe('learner');
  expect(screen.getByTestId('redirect')).toHaveTextContent('/(tabs)/home');
  expect(screen.queryByText('Get started')).toBeNull();
});

test('Android back navigates to the previous step and leaves the first step to the OS', async () => {
  const backListener = jest.spyOn(BackHandler, 'addEventListener');
  const backEvent = { type: 'hardwareBackPress', timeStamp: Date.now() };
  await render(<OnboardingScreen />);
  expect(backListener.mock.calls.at(-1)![1](backEvent)).toBe(false);
  await fireEvent.press(screen.getByText('Skip intro'));
  await act(() => { expect(backListener.mock.calls.at(-1)![1](backEvent)).toBe(true); });
  expect(screen.getByLabelText('Introduction, step 3 of 3')).toBeTruthy();
  await act(() => { expect(backListener.mock.calls.at(-1)![1](backEvent)).toBe(true); });
  expect(screen.getByLabelText('Introduction, step 2 of 3')).toBeTruthy();
});
