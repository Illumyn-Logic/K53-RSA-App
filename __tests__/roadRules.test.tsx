import { act, fireEvent, render, screen } from '@testing-library/react-native';
import StudyCategoryScreen from '@/app/study/[id]';
import RoadRuleLessonScreen from '@/app/study/road_rules/[lessonId]';
import { RoadRuleLessonReader } from '@/components/study/RoadRulesCourse';
import { roadRuleChapters, roadRuleLessons, roadRuleSources, searchRoadRuleChapters } from '@/data/roadRules';
import { normalizeSavedState } from '@/utils/persistedState';
import { useAppStore } from '@/store/useAppStore';

const mockRouter = { push: jest.fn(), replace: jest.fn(), dismissTo: jest.fn() };
let mockParams: { id?: string; lessonId?: string } = {};
jest.mock('expo-router', () => ({ useRouter: () => mockRouter, useLocalSearchParams: () => mockParams }));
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

test('all published lessons have unique deep links, official references and complete teaching content', () => {
  expect(new Set(roadRuleLessons.map((lesson) => lesson.id)).size).toBe(roadRuleLessons.length);
  for (const chapter of roadRuleChapters) {
    expect(chapter.lessons.length).toBeGreaterThan(0);
    for (const lesson of chapter.lessons) {
      expect(lesson.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(lesson.points.length).toBeGreaterThanOrEqual(3);
      expect(lesson.scenario.question.length).toBeGreaterThan(10);
      expect(lesson.scenario.answer.length).toBeGreaterThan(10);
      expect(lesson.sources.length).toBeGreaterThan(0);
      for (const source of lesson.sources) {
        const url = new URL(roadRuleSources[source.id].url);
        expect(url.protocol).toBe('https:');
        expect(url.hostname).toMatch(/(?:^|\.)gov\.za$/);
        expect(source.reference.length).toBeGreaterThan(0);
      }
    }
  }
});

test('search matches rule text and vehicle notes, tolerates whitespace and never changes the course order', () => {
  const before = roadRuleLessons.map((lesson) => lesson.id);
  expect(searchRoadRuleChapters('  TREAD  1 mm  ').flatMap((chapter) => chapter.lessons.map((lesson) => lesson.id))).toEqual(['vehicle-condition']);
  expect(searchRoadRuleChapters('braking performance').flatMap((chapter) => chapter.lessons.map((lesson) => lesson.id))).toContain('following-distance');
  expect(searchRoadRuleChapters('unfindable search phrase')).toHaveLength(0);
  expect(searchRoadRuleChapters('  ').flatMap((chapter) => chapter.lessons.map((lesson) => lesson.id))).toEqual(before);
  expect(roadRuleLessons.map((lesson) => lesson.id)).toEqual(before);
});

test('the road-rules route presents chapters, searchable lessons, empty-state recovery and a matching practice handoff', async () => {
  mockParams = { id: 'road_rules' };
  await render(<StudyCategoryScreen />);
  expect(screen.getByText(`${roadRuleChapters.length} CHAPTERS · ${roadRuleLessons.length} SHORT LESSONS`)).toBeTruthy();
  expect(screen.queryByText('3 introductory review notes')).toBeNull();
  expect(screen.getAllByRole('button', { name: /^Read / })).toHaveLength(roadRuleLessons.length);
  await fireEvent.changeText(screen.getByLabelText('Search road rule lessons'), 'tyres');
  await fireEvent.press(screen.getByRole('button', { name: 'Read Brakes, tyres and roadworthiness' }));
  expect(mockRouter.push).toHaveBeenLastCalledWith({ pathname: '/study/road_rules/[lessonId]', params: { lessonId: 'vehicle-condition' } });
  await fireEvent.changeText(screen.getByLabelText('Search road rule lessons'), 'zzzzzz');
  expect(screen.getByText('No matching lessons')).toBeTruthy();
  await fireEvent.press(screen.getByText('Show all lessons'));
  expect(screen.getAllByRole('button', { name: /^Read / })).toHaveLength(roadRuleLessons.length);
  await fireEvent.press(screen.getByText('Start learning'));
  expect(mockRouter.push).toHaveBeenLastCalledWith({ pathname: '/study/road_rules/[lessonId]', params: { lessonId: roadRuleLessons[0].id } });
  await fireEvent.press(screen.getByText('Practise road rules'));
  expect(mockRouter.dismissTo).toHaveBeenLastCalledWith({ pathname: '/(tabs)/practice', params: { category: 'road_rules' } });
});

test('a deep-linked lesson reveals an explanation and uses the saved vehicle route without recording a practice result', async () => {
  mockParams = { lessonId: 'following-distance' };
  await render(<RoadRuleLessonScreen />);
  expect(screen.getByText('FOR YOUR LIGHT VEHICLE ROUTE')).toBeTruthy();
  const answer = roadRuleLessons.find((lesson) => lesson.id === 'following-distance')!.scenario.answer;
  expect(screen.queryByText(answer)).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Reveal the answer' }));
  expect(screen.getByText(answer)).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Hide the answer', expanded: true })).toBeTruthy();
  await act(() => { useAppStore.getState().setVehicleType('code10'); });
  expect(screen.getByText('FOR YOUR HEAVY VEHICLE ROUTE')).toBeTruthy();
  expect(screen.queryByText('FOR YOUR LIGHT VEHICLE ROUTE')).toBeNull();
  expect(useAppStore.getState().testHistory).toHaveLength(0);
  expect(useAppStore.getState().gamification.xp).toBe(0);
  await fireEvent.press(screen.getByText('Back to road rules'));
  expect(mockRouter.dismissTo).toHaveBeenCalledWith('/study/road_rules');
});

test('moving between lessons resets the self-check and supports cross-chapter previous/next links', async () => {
  const view = await render(<RoadRuleLessonReader lessonId="signals-and-priority" />);
  await fireEvent.press(screen.getByText('Reveal the answer'));
  await fireEvent.press(screen.getByText('Next: Speed limits'));
  expect(mockRouter.replace).toHaveBeenLastCalledWith({ pathname: '/study/road_rules/[lessonId]', params: { lessonId: 'speed-limits' } });
  await view.rerender(<RoadRuleLessonReader lessonId="speed-limits" />);
  expect(screen.getByText('Reveal the answer')).toBeTruthy();
  expect(screen.queryByText('Hide the answer')).toBeNull();
  await fireEvent.press(screen.getByText('Previous: Signals and instructions'));
  expect(mockRouter.replace).toHaveBeenLastCalledWith({ pathname: '/study/road_rules/[lessonId]', params: { lessonId: 'signals-and-priority' } });
  expect(screen.getByRole('link', { name: 'Government · Vehicle speed limits amendment ↗' }).props.testID).toBe(roadRuleSources.goodsSpeed.url);
});

test('the final lesson hands off to practice without claiming completion, and an invalid deep link offers recovery', async () => {
  const view = await render(<RoadRuleLessonReader lessonId={roadRuleLessons.at(-1)!.id} />);
  expect(screen.queryByRole('button', { name: /^Next:/ })).toBeNull();
  await fireEvent.press(screen.getByText('Practise road rules'));
  expect(mockRouter.dismissTo).toHaveBeenLastCalledWith({ pathname: '/(tabs)/practice', params: { category: 'road_rules' } });
  await view.rerender(<RoadRuleLessonReader lessonId="unknown-lesson" />);
  expect(screen.getByText('Lesson not found')).toBeTruthy();
  await fireEvent.press(screen.getByText('Back to road rules'));
  expect(mockRouter.dismissTo).toHaveBeenLastCalledWith('/study/road_rules');
});
