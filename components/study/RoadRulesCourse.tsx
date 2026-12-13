import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen } from '@/components/ui/Screen';
import { Button } from '@/components/ui/Button';
import { ExternalLink } from '@/components/ExternalLink';
import { useAppStore } from '@/store/useAppStore';
import { getLearnerRoute } from '@/utils/learningPath';
import { getQuestionPool } from '@/utils/testEngine';
import { RelatedSigns } from '@/components/study/RelatedSigns';
import {
  findRoadRuleLesson, roadRuleChapters, roadRuleLessons, roadRuleSources,
  roadRulesReviewedOn, searchRoadRuleChapters, type RoadRuleLesson,
} from '@/data/roadRules';

const lessonHref = (lessonId: string) => ({ pathname: '/study/road_rules/[lessonId]' as const, params: { lessonId } });
const practiceHref = { pathname: '/(tabs)/practice' as const, params: { category: 'road_rules' } };
const practiceQuestionCount = getQuestionPool('road_rules').length;

function BackButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={title} onPress={onPress} style={styles.back}>
      <Ionicons name="arrow-back" size={19} color="#1d4ed8" />
      <Text style={styles.backText}>{title}</Text>
    </TouchableOpacity>
  );
}

function Sources({ lesson }: { lesson: RoadRuleLesson }) {
  return (
    <View style={styles.sources}>
      <Text accessibilityRole="header" style={styles.smallHeading}>Go to the source</Text>
      {lesson.sources.map((source) => (
        <View key={source.id} style={styles.sourceItem}>
          <ExternalLink href={roadRuleSources[source.id].url} style={styles.sourceLink}>
            {roadRuleSources[source.id].title} ↗
          </ExternalLink>
          <Text style={styles.small}>{source.reference}</Text>
        </View>
      ))}
      <Text style={styles.small}>Reviewed {roadRulesReviewedOn}. Links open online; lesson text is available offline in the installed app.</Text>
    </View>
  );
}

export function RoadRulesCourse() {
  const router = useRouter();
  const vehicle = useAppStore((state) => state.selectedVehicleType);
  const [query, setQuery] = useState('');
  const chapters = searchRoadRuleChapters(query);
  const resultCount = chapters.reduce((total, chapter) => total + chapter.lessons.length, 0);
  return (
    <Screen scroll>
      <BackButton title="Back to Study" onPress={() => router.dismissTo('/(tabs)/study')} />
      <View style={styles.pageHeading}>
        <View style={styles.headingCopy}>
          <Text style={styles.eyebrow}>YOUR ROAD KNOWLEDGE</Text>
          <Text accessibilityRole="header" style={styles.title}>Rules of the Road</Text>
        </View>
        <View style={styles.pageIcon} aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Ionicons name="git-compare-outline" size={27} color="#1d4ed8" />
        </View>
      </View>
      <Text style={styles.body}>Learn the rule, understand the reason, then work through an everyday situation.</Text>
      <View style={styles.hero}>
        <Text style={styles.heroEyebrow}>{roadRuleChapters.length} CHAPTERS · {roadRuleLessons.length} SHORT LESSONS</Text>
        <Text style={styles.heroTitle}>Make safer decisions.{"\n"}One rule at a time.</Text>
        <Text style={styles.heroBody}>Start at the beginning or find a rule you want to revisit. Each lesson has key points, a common mistake and a self-check.</Text>
        <View style={styles.routeBadge}><Text style={styles.routeBadgeText}>{getLearnerRoute(vehicle).label}</Text></View>
        <Button title="Start learning" onPress={() => router.push(lessonHref(roadRuleLessons[0].id))} style={styles.roundButton} />
      </View>
      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={21} color="#64748b" />
        <TextInput
          accessibilityLabel="Search road rule lessons"
          placeholder="Find a rule, e.g. parking or overtaking"
          placeholderTextColor="#64748b"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          returnKeyType="search"
          style={styles.search}
        />
        {query.length > 0 && (
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setQuery('')} style={styles.clearSearch}>
            <Ionicons name="close-circle" size={22} color="#64748b" />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.sectionHeading}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>{query.trim() ? 'Search results' : 'Explore the chapters'}</Text>
        <Text accessibilityLiveRegion="polite" style={styles.small}>{resultCount} {resultCount === 1 ? 'lesson' : 'lessons'}</Text>
      </View>
      {chapters.map((chapter) => (
        <View key={chapter.id} style={styles.chapter}>
          <View style={styles.chapterHeading}>
            <Text style={styles.chapterNumber}>{String(roadRuleChapters.findIndex((item) => item.id === chapter.id) + 1).padStart(2, '0')}</Text>
            <View style={styles.headingCopy}>
              <Text accessibilityRole="header" style={styles.chapterTitle}>{chapter.title}</Text>
              <Text style={styles.small}>{chapter.description}</Text>
            </View>
          </View>
          {chapter.lessons.map((lesson) => (
            <TouchableOpacity key={lesson.id} accessibilityRole="button" accessibilityLabel={`Read ${lesson.title}`} onPress={() => router.push(lessonHref(lesson.id))} style={styles.lessonRow}>
              <View style={styles.headingCopy}>
                <Text style={styles.lessonTitle}>{lesson.title}</Text>
                <Text style={styles.small}>{lesson.summary}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#1d4ed8" />
            </TouchableOpacity>
          ))}
        </View>
      ))}
      {resultCount === 0 && (
        <View style={styles.panel}>
          <Text style={styles.smallHeading}>No matching lessons</Text>
          <Text style={styles.body}>Try a shorter phrase such as “lights”, “tyres” or “following distance”.</Text>
          <Button title="Show all lessons" variant="outline" onPress={() => setQuery('')} />
        </View>
      )}
      <View style={styles.panel}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>Put the rules into practice</Text>
        <Text style={styles.body}>The current road-rules practice set has {practiceQuestionCount} introductory questions. It checks only part of these lessons.</Text>
        <Button title="Practise road rules" disabled={!practiceQuestionCount} onPress={() => router.dismissTo(practiceHref)} style={styles.roundButton} />
      </View>
      <View style={styles.sources}>
        <Text accessibilityRole="header" style={styles.smallHeading}>Built from the official study areas</Text>
        <Text style={styles.small}>Plain-language lessons based on the Department of Transport learner manuals, with later requirements checked against government sources. Use the full manuals for complete vehicle-specific coverage.</Text>
        <ExternalLink href={roadRuleSources.rules.url} style={styles.sourceLink}>NaTIS · Full rules manual ↗</ExternalLink>
        <Text style={styles.small}>Reviewed {roadRulesReviewedOn}. Sources and section references appear in each lesson.</Text>
      </View>
    </Screen>
  );
}

export function RoadRuleLessonReader({ lessonId }: { lessonId: string | undefined }) {
  const router = useRouter();
  const lesson = findRoadRuleLesson(lessonId);
  if (!lesson) {
    return (
      <Screen scroll>
        <BackButton title="Back to road rules" onPress={() => router.dismissTo('/study/road_rules')} />
        <Text accessibilityRole="header" style={styles.title}>Lesson not found</Text>
        <Text style={styles.body}>Choose a lesson from the road-rules chapters.</Text>
      </Screen>
    );
  }
  // Remount the reading view on Next/Previous so scroll and self-check state reset.
  return <LessonContent key={lesson.id} lesson={lesson} />;
}

function LessonContent({ lesson }: { lesson: RoadRuleLesson }) {
  const router = useRouter();
  const vehicle = useAppStore((state) => state.selectedVehicleType);
  const [revealed, setRevealed] = useState(false);
  const index = roadRuleLessons.findIndex((item) => item.id === lesson.id);
  const chapter = roadRuleChapters.find((item) => item.lessons.some((item) => item.id === lesson.id))!;
  const previous = roadRuleLessons[index - 1];
  const next = roadRuleLessons[index + 1];
  const routeNote = lesson.routeNotes?.[vehicle];
  return (
    <Screen scroll>
      <BackButton title="Back to road rules" onPress={() => router.dismissTo('/study/road_rules')} />
      <View style={styles.sectionHeading}>
        <Text style={styles.eyebrow}>{chapter.title.toLocaleUpperCase()}</Text>
        <Text style={styles.small}>Lesson {index + 1} of {roadRuleLessons.length}</Text>
      </View>
      <Text accessibilityRole="header" style={styles.title}>{lesson.title}</Text>
      <Text style={styles.body}>{lesson.summary}</Text>
      <View style={styles.takeaway}>
        <Text style={styles.heroEyebrow}>THE KEY IDEA</Text>
        <Text style={styles.takeawayText}>{lesson.takeaway}</Text>
      </View>
      {lesson.facts && (
        <View style={styles.factSection}>
          {lesson.factNote && <Text style={styles.small}>{lesson.factNote}</Text>}
          <View style={styles.factGrid}>
            {lesson.facts.map((fact) => (
              <View key={fact.value} style={styles.factTile}>
                <Text style={styles.factValue}>{fact.value}</Text>
                <Text style={styles.small}>{fact.label}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
      <View style={styles.panel}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>Know the rule</Text>
        {lesson.points.map((point, pointIndex) => (
          <View key={point.title} style={styles.point}>
            <Text style={styles.pointNumber}>{String(pointIndex + 1).padStart(2, '0')}</Text>
            <View style={styles.headingCopy}>
              <Text style={styles.smallHeading}>{point.title}</Text>
              <Text style={styles.body}>{point.body}</Text>
            </View>
          </View>
        ))}
      </View>
      {routeNote && (
        <View style={styles.routeNote}>
          <Text style={styles.eyebrow}>FOR YOUR {getLearnerRoute(vehicle).shortLabel.toLocaleUpperCase()} ROUTE</Text>
          <Text style={styles.body}>{routeNote}</Text>
        </View>
      )}
      <View style={styles.caution}>
        <Text accessibilityRole="header" style={styles.cautionTitle}>A common mix-up</Text>
        <Text style={styles.cautionBody}>{lesson.watchOut}</Text>
      </View>
      <View style={styles.panel}>
        <Text style={styles.eyebrow}>THINK IT THROUGH</Text>
        <Text accessibilityRole="header" style={styles.sectionTitle}>{lesson.scenario.question}</Text>
        <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: revealed }} aria-expanded={revealed} onPress={() => setRevealed(!revealed)} style={styles.reveal}>
          <Text style={styles.backText}>{revealed ? 'Hide the answer' : 'Reveal the answer'}</Text>
          <Ionicons name={revealed ? 'chevron-up' : 'chevron-down'} size={18} color="#1d4ed8" />
        </TouchableOpacity>
        {revealed && <View accessibilityLiveRegion="polite" style={styles.answer}><Text style={styles.body}>{lesson.scenario.answer}</Text></View>}
      </View>
      <RelatedSigns ids={lesson.signIds} />
      <Sources lesson={lesson} />
      <View style={styles.lessonNavigation}>
        {next ? (
          <Button title={`Next: ${next.title}`} onPress={() => router.replace(lessonHref(next.id))} style={styles.roundButton} />
        ) : (
          <>
            <Text style={styles.body}>You have reached the final lesson. Revisit any chapter or try the introductory practice set ({practiceQuestionCount} questions).</Text>
            <Button title="Practise road rules" disabled={!practiceQuestionCount} onPress={() => router.dismissTo(practiceHref)} style={styles.roundButton} />
          </>
        )}
        {previous && <Button title={`Previous: ${previous.title}`} variant="outline" onPress={() => router.replace(lessonHref(previous.id))} style={styles.roundButton} />}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, alignSelf: 'flex-start', paddingRight: 12 },
  backText: { color: '#1d4ed8', fontSize: 14, fontWeight: '600', flexShrink: 1 },
  pageHeading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headingCopy: { flex: 1, minWidth: 0, gap: 5 },
  pageIcon: { width: 50, height: 50, borderRadius: 16, backgroundColor: '#e8efff', alignItems: 'center', justifyContent: 'center' },
  eyebrow: { color: '#1d4ed8', fontSize: 10, letterSpacing: 1, fontWeight: '700', flexShrink: 1 },
  title: { color: '#172554', fontSize: 28, lineHeight: 35, fontWeight: '700' },
  body: { color: '#475569', fontSize: 15, lineHeight: 24 },
  small: { color: '#64748b', fontSize: 12, lineHeight: 19 },
  hero: { padding: 22, borderRadius: 24, backgroundColor: '#172554', gap: 15, marginVertical: 6 },
  heroEyebrow: { color: '#bfdbfe', fontSize: 10, letterSpacing: 1.2, fontWeight: '700' },
  heroTitle: { color: '#fff', fontSize: 27, lineHeight: 35, fontWeight: '700' },
  heroBody: { color: '#dbeafe', fontSize: 14, lineHeight: 22 },
  routeBadge: { backgroundColor: '#253b75', alignSelf: 'flex-start', borderRadius: 10, paddingVertical: 7, paddingHorizontal: 10 },
  routeBadgeText: { color: '#dbeafe', fontSize: 12, fontWeight: '600' },
  roundButton: { borderRadius: 13 },
  searchWrap: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 14, flexDirection: 'row', alignItems: 'center', paddingLeft: 14, gap: 8, minHeight: 52 },
  search: { color: '#172554', flex: 1, minWidth: 0, fontSize: 14, paddingVertical: 14, paddingRight: 8 },
  clearSearch: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginTop: 6 },
  sectionTitle: { color: '#172554', fontSize: 18, lineHeight: 26, fontWeight: '700' },
  chapter: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 20, overflow: 'hidden', marginBottom: 4 },
  chapterHeading: { flexDirection: 'row', padding: 18, gap: 12, alignItems: 'flex-start', backgroundColor: '#eef3ff' },
  chapterNumber: { color: '#1d4ed8', fontSize: 20, fontWeight: '700', minWidth: 28 },
  chapterTitle: { color: '#172554', fontSize: 17, fontWeight: '700', lineHeight: 24 },
  lessonRow: { flexDirection: 'row', gap: 12, alignItems: 'center', padding: 18, minHeight: 76, borderTopWidth: 1, borderTopColor: '#eef2f6' },
  lessonTitle: { color: '#172554', fontSize: 15, lineHeight: 22, fontWeight: '600' },
  panel: { padding: 20, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0', gap: 16 },
  smallHeading: { color: '#172554', fontSize: 16, lineHeight: 24, fontWeight: '700' },
  sources: { gap: 10, paddingVertical: 12 },
  sourceItem: { gap: 2 },
  sourceLink: { fontSize: 14, lineHeight: 23, color: '#1d4ed8', paddingVertical: 10, textDecorationLine: 'underline' },
  takeaway: { padding: 22, borderRadius: 20, backgroundColor: '#172554', gap: 10, marginVertical: 4 },
  takeawayText: { color: '#fff', fontSize: 20, lineHeight: 29, fontWeight: '600' },
  factGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  factSection: { gap: 10 },
  factTile: { flexBasis: 120, flexGrow: 1, padding: 16, backgroundColor: '#e8efff', borderRadius: 16, gap: 6 },
  factValue: { color: '#1d4ed8', fontSize: 28, fontWeight: '700' },
  point: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  pointNumber: { color: '#1d4ed8', fontSize: 12, fontWeight: '700', lineHeight: 24 },
  routeNote: { backgroundColor: '#eff6ff', borderRadius: 18, padding: 20, gap: 8, borderLeftWidth: 3, borderLeftColor: '#1d4ed8' },
  caution: { backgroundColor: '#fff6e6', borderRadius: 18, padding: 20, gap: 8 },
  cautionTitle: { color: '#854d0e', fontSize: 16, fontWeight: '700' },
  cautionBody: { color: '#713f12', fontSize: 14, lineHeight: 23 },
  reveal: { minHeight: 48, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  answer: { backgroundColor: '#eff6ff', borderRadius: 12, padding: 14 },
  lessonNavigation: { gap: 12, paddingBottom: 16 },
});
