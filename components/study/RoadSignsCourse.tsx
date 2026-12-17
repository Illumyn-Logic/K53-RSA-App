import { useState } from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen } from '@/components/ui/Screen';
import { Button } from '@/components/ui/Button';
import { ExternalLink } from '@/components/ExternalLink';
import { SignCard } from '@/components/study/SignCard';
import { filterRoadSigns, getRoadSign, getSignFamily, getSignImage, getSignSections, roadSigns, signArtworkCredit, signFamilies, signsManualUrl, signsReviewedOn } from '@/data/roadSigns';
import { getQuestionPool } from '@/utils/testEngine';
import { theme } from '@/constants/theme';

const signHref = (signId: string) => ({ pathname: '/study/road_signs/[signId]' as const, params: { signId } });
const practiceHref = { pathname: '/(tabs)/practice' as const, params: { category: 'road_signs' } };
const signQuestions = getQuestionPool('road_signs');

export function RoadSignsCourse() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const columns = width >= 760 ? 3 : 2;
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState('all');
  const [section, setSection] = useState('all');
  const sections = getSignSections(family);
  const signs = filterRoadSigns(query, family, section);
  // Complete the last row so flex sizing keeps every card the same width.
  const items = [...signs, ...Array.from({ length: (columns - signs.length % columns) % columns }, () => null)];
  const reset = () => { setQuery(''); setFamily('all'); setSection('all'); };
  return (
    <Screen>
      <FlatList
        key={columns}
        data={items}
        numColumns={columns}
        keyExtractor={(sign, index) => sign?.id ?? `empty-${index}`}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columns}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={12}
        ListHeaderComponent={
          <View style={styles.header}>
            <BackButton title="Back to Study" onPress={() => router.dismissTo('/(tabs)/study')} />
            <Text style={styles.eyebrow}>SEE IT. UNDERSTAND IT.</Text>
            <Text accessibilityRole="header" style={styles.title}>Road Signs, Signals &amp; Markings</Text>
            <Text style={styles.body}>Learn the meaning, then the action. Explore signs, road markings and signals at your own pace.</Text>
            <View style={styles.hero}>
              <Text style={styles.heroLabel}>{roadSigns.length} ILLUSTRATIONS · {signFamilies.length} FAMILIES</Text>
              <View style={styles.heroImages} aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                {['R1', 'R3', 'W308'].map((id) => <View key={id} style={styles.heroImageBox}><Image source={getSignImage(id)} style={styles.heroImage} resizeMode="contain" /></View>)}
              </View>
              <Text style={styles.heroBody}>{signQuestions.length} practice questions, including {signQuestions.filter((question) => question.signId).length} with illustrations.</Text>
              <Button title="Practise road signs" onPress={() => router.dismissTo(practiceHref)} style={styles.roundButton} />
            </View>
            <View style={styles.searchBox}>
              <Ionicons name="search-outline" size={20} color="#64748b" />
              <TextInput accessibilityLabel="Search road signs" placeholder="Search a name, meaning or code" placeholderTextColor="#64748b" value={query} onChangeText={setQuery} autoCorrect={false} style={styles.search} />
              {query.length > 0 && <TouchableOpacity accessibilityRole="button" accessibilityLabel="Clear sign search" style={styles.clearSearch} onPress={() => setQuery('')}><Ionicons name="close-circle" size={21} color="#64748b" /></TouchableOpacity>}
            </View>
            <View style={styles.filters} accessibilityRole="radiogroup" accessibilityLabel="Sign family">
              {[{ id: 'all', name: 'All' }, ...signFamilies].map((item) => (
                <TouchableOpacity key={item.id} accessibilityRole="radio" accessibilityLabel={item.name} accessibilityState={{ checked: family === item.id }} aria-checked={family === item.id} onPress={() => { setFamily(item.id); setSection('all'); }} style={[styles.filter, family === item.id && styles.filterActive]}>
                  <Text style={[styles.filterText, family === item.id && styles.filterTextActive]}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {sections.length > 1 && (
              <View style={styles.groupPicker}>
                <Text style={styles.small}>Narrow by group · swipe for more</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.groupOptions} accessibilityRole="radiogroup" accessibilityLabel="Sign group">
                  {['all', ...sections].map(item => (
                    <TouchableOpacity key={item} accessibilityRole="radio" accessibilityLabel={item === 'all' ? 'All groups' : item} accessibilityState={{ checked: section === item }} aria-checked={section === item} onPress={() => setSection(item)} style={[styles.filter, section === item && styles.filterActive]}>
                      <Text style={[styles.filterText, section === item && styles.filterTextActive]}>{item === 'all' ? 'All groups' : item}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
            <View style={styles.sectionRow}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>{getSignFamily(family)?.name ?? 'Explore the library'}</Text>
              <Text accessibilityLiveRegion="polite" style={styles.small}>{signs.length} {signs.length === 1 ? 'illustration' : 'illustrations'}</Text>
            </View>
          </View>
        }
        renderItem={({ item }) => item ? <SignCard sign={item} onPress={() => router.push(signHref(item.id))} /> : <View style={styles.emptyCell} />}
        ListEmptyComponent={<View style={styles.panel}><Text style={styles.sectionTitle}>No matching signs</Text><Text style={styles.body}>Try another word or choose All to search across every family.</Text><Button title="Show all signs" variant="outline" onPress={reset} /></View>}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text accessibilityRole="header" style={styles.sectionTitle}>Read the complete message</Text>
            <Text style={styles.body}>Common signs appear first, followed by the wider chart collection. Read supplementary plates with the main sign. Signal-face diagrams show the available lamps; respond to the lamp actually illuminated on the road.</Text>
            <ExternalLink href={signsManualUrl} style={styles.link}>Official sign manual ↗</ExternalLink>
            <Text style={styles.small}>{signArtworkCredit}. Illustrations show examples; numbers and place names can differ on the road.</Text>
          </View>
        }
      />
    </Screen>
  );
}

function BackButton({ title, onPress }: { title: string; onPress: () => void }) {
  return <TouchableOpacity accessibilityRole="button" accessibilityLabel={title} onPress={onPress} style={styles.back}><Ionicons name="arrow-back" size={18} color="#1d4ed8" /><Text style={styles.backText}>{title}</Text></TouchableOpacity>;
}

export function RoadSignReader({ signId }: { signId: string | undefined }) {
  const router = useRouter();
  const sign = getRoadSign(signId);
  if (!sign) return <Screen scroll><BackButton title="Back to road signs" onPress={() => router.dismissTo('/study/road_signs')} /><Text accessibilityRole="header" style={styles.title}>Sign not found</Text><Text style={styles.body}>Choose an illustration from the road-sign library.</Text></Screen>;
  const index = roadSigns.findIndex((item) => item.id === sign.id);
  const next = roadSigns[index + 1];
  const previous = roadSigns[index - 1];
  return (
    <Screen key={sign.id} scroll>
      <BackButton title="Back to road signs" onPress={() => router.dismissTo('/study/road_signs')} />
      <Text style={styles.eyebrow}>{sign.code} · {getSignFamily(sign.family)?.name.toLocaleUpperCase()}</Text>
      <Text accessibilityRole="header" style={styles.title}>{sign.name}</Text>
      <Text style={styles.small}>{sign.section}</Text>
      <View style={styles.readerImageBox}><Image source={getSignImage(sign.id)} accessibilityLabel={sign.appearance} accessible style={styles.readerImage} resizeMode="contain" /></View>
      <View style={styles.meaning}><Text style={styles.heroLabel}>WHAT IT MEANS</Text><Text style={styles.meaningText}>{sign.meaning}</Text></View>
      <View style={styles.panel}><Text accessibilityRole="header" style={styles.sectionTitle}>What you should do</Text><Text style={styles.body}>{sign.action}</Text></View>
      {sign.remember && <View style={styles.remember}><Text style={styles.rememberTitle}>Remember</Text><Text style={styles.rememberBody}>{sign.remember}</Text></View>}
      {sign.ruleId && <Button title="Study the related road rule" variant="outline" onPress={() => router.push({ pathname: '/study/road_rules/[lessonId]', params: { lessonId: sign.ruleId! } })} style={styles.roundButton} />}
      <View style={styles.footer}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>Source and context</Text>
        <ExternalLink href={(sign.sourceUrl ?? signsManualUrl) as `https://${string}`} style={styles.link}>{sign.sourceUrl ? 'Department of Transport · reference ↗' : 'NaTIS · Road Traffic Signs manual ↗'}</ExternalLink>
        <Text style={styles.small}>{sign.reference}. Meaning and action summarised from the referenced manual and chart material.</Text>
        <Text style={styles.small}>{signArtworkCredit}. Content reviewed {signsReviewedOn}. Check current official material alongside this guide.</Text>
      </View>
      <Button title="Practise road signs" onPress={() => router.dismissTo(practiceHref)} style={styles.roundButton} />
      {next && <Button title={`Next in library: ${next.name}`} variant="outline" onPress={() => router.replace(signHref(next.id))} style={styles.roundButton} />}
      {previous && <Button title={`Previous: ${previous.name}`} variant="outline" onPress={() => router.replace(signHref(previous.id))} style={styles.roundButton} />}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 }, listContent: { paddingBottom: 24 }, columns: { gap: 12, marginBottom: 12 }, header: { gap: 12, paddingBottom: 16 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, alignSelf: 'flex-start', paddingRight: 12 }, backText: { color: '#1d4ed8', fontSize: 14, fontWeight: '600' },
  title: { fontSize: 28, lineHeight: 35, color: '#172554', fontWeight: '700' }, eyebrow: { color: '#1d4ed8', fontSize: 10, letterSpacing: 1, fontWeight: '700' },
  body: { fontSize: 15, lineHeight: 24, color: '#475569' }, small: { fontSize: 12, lineHeight: 19, color: '#64748b' },
  hero: { backgroundColor: '#172554', padding: 22, borderRadius: 24, gap: 14, marginVertical: 4 }, heroLabel: { color: '#bfdbfe', fontSize: 10, letterSpacing: 1, fontWeight: '700' },
  heroImages: { flexDirection: 'row', gap: 12 }, heroImageBox: { backgroundColor: '#fff', borderRadius: 14, padding: 8 }, heroImage: { width: 50, height: 50 },
  heroBody: { color: '#dbeafe', fontSize: 14, lineHeight: 22 }, roundButton: { borderRadius: 13 }, emptyCell: { flex: 1 },
  searchBox: { backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 14, paddingLeft: 14, gap: 8, minHeight: 52 },
  search: { flex: 1, minWidth: 0, paddingVertical: 14, paddingRight: 8, color: '#172554', fontSize: 14 }, clearSearch: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, filter: { paddingHorizontal: 13, paddingVertical: 12, minHeight: 48, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.card, justifyContent: 'center' },
  groupPicker: { gap: 8 }, groupOptions: { gap: 8, paddingBottom: 4 },
  filterActive: { backgroundColor: '#1d4ed8', borderColor: '#1d4ed8' }, filterText: { color: '#475569', fontSize: 12, fontWeight: '600' }, filterTextActive: { color: '#fff' },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginTop: 6 }, sectionTitle: { fontSize: 18, lineHeight: 26, fontWeight: '700', color: '#172554' },
  panel: { padding: 20, borderRadius: 20, borderWidth: 1, borderColor: '#e2e8f0', backgroundColor: '#fff', gap: 12 }, footer: { gap: 10, marginTop: 12, paddingBottom: 12 },
  link: { fontSize: 14, lineHeight: 23, color: '#1d4ed8', paddingVertical: 12, textDecorationLine: 'underline' },
  readerImageBox: { borderRadius: 20, padding: 20, alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#e2e8f0' }, readerImage: { width: '100%', maxWidth: 320, height: 210 },
  meaning: { backgroundColor: '#172554', borderRadius: 20, padding: 22, gap: 10 }, meaningText: { color: '#fff', fontSize: 20, lineHeight: 29, fontWeight: '600' },
  remember: { backgroundColor: '#fff6e6', borderRadius: 18, padding: 20, gap: 8 }, rememberTitle: { color: '#854d0e', fontSize: 16, fontWeight: '700' }, rememberBody: { color: '#713f12', fontSize: 14, lineHeight: 23 },
});
