import { useEffect, useRef } from 'react';
import {
  AccessibilityInfo,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { Screen } from '@/components/ui/Screen';
import { theme } from '@/constants/theme';

export const INTRO_STEPS = 3;

const slides = [
  {
    eyebrow: 'Welcome to K53 RSA',
    title: 'Your road to confidence starts here.',
    description: 'Build your South African road knowledge, prepare for your learner’s licence or refresh what you know. We’ll help you find your next step.',
  },
  {
    eyebrow: 'Understand. Practise. Repeat.',
    title: 'Learn the basics. Put them into practice.',
    description: 'Explore road signs, rules of the road and vehicle controls. Try a practice session, then review your answers and explanations.',
  },
  {
    eyebrow: 'Go at your own pace',
    title: 'Pick up where you left off.',
    description: 'Save a practice session for later and follow your learning progress. Small steps can become a steady study habit.',
  },
];

type WelcomeFlowProps = {
  step: number;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
};

function IntroductionArt({ step }: { step: number }) {
  return (
    <View
      style={[styles.art, step === 0 && styles.darkArt, step === 2 && styles.greenArt]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      aria-hidden
    >
      {step === 0 ? (
        <>
          <View style={styles.artHeadingRow}>
            <Text style={styles.darkArtCaption}>A CLEAR PATH AHEAD</Text>
            <Ionicons name="navigate" size={22} color="#bfdbfe" />
          </View>
          <View style={styles.routeLine} />
          {[
            { icon: 'book-outline' as const, title: 'Learn the essentials', detail: 'Start with the foundations' },
            { icon: 'create-outline' as const, title: 'Put knowledge to work', detail: 'Practise and review' },
            { icon: 'trending-up-outline' as const, title: 'Keep moving forward', detail: 'See your progress grow' },
          ].map((item, index) => (
            <View key={item.title} style={styles.routeStop}>
              <View style={[styles.routeIcon, index === 2 && styles.lastStop]}>
                <Ionicons name={item.icon} size={23} color={index === 2 ? '#172554' : '#ffffff'} />
              </View>
              <View style={styles.routeCopy}>
                <Text style={styles.routeTitle}>{item.title}</Text>
                <Text style={styles.routeDetail}>{item.detail}</Text>
              </View>
              <Text style={styles.stopNumber}>0{index + 1}</Text>
            </View>
          ))}
        </>
      ) : step === 1 ? (
        <>
          <Text style={styles.artCaption}>YOUR LEARNING TOOLKIT</Text>
          <View style={styles.topicRow}>
            {[
              { icon: 'stop-circle-outline' as const, label: 'Signs', color: '#b91c1c', tint: '#fef2f2' },
              { icon: 'git-compare-outline' as const, label: 'Rules', color: '#1d4ed8', tint: '#eff6ff' },
              { icon: 'speedometer-outline' as const, label: 'Controls', color: '#6d28d9', tint: '#f5f3ff' },
            ].map((topic) => (
              <View key={topic.label} style={styles.topicCard}>
                <View style={[styles.topicIcon, { backgroundColor: topic.tint }]}>
                  <Ionicons name={topic.icon} size={30} color={topic.color} />
                </View>
                <Text style={styles.topicLabel}>{topic.label}</Text>
              </View>
            ))}
          </View>
          <View style={styles.reviewCard}>
            <View style={styles.reviewIcon}><Ionicons name="checkmark" size={20} color="#166534" /></View>
            <View style={styles.routeCopy}>
              <Text style={styles.cardTitle}>Every answer is a chance to learn</Text>
              <Text style={styles.cardDetail}>Practise, review, try again.</Text>
            </View>
          </View>
        </>
      ) : (
        <>
          <View style={styles.artHeadingRow}>
            <Text style={styles.artCaption}>PROGRESS AT YOUR PACE</Text>
            <Ionicons name="leaf-outline" size={23} color="#166534" />
          </View>
          <View style={styles.savedCard}>
            <View style={styles.savedHeading}>
              <View style={styles.savedIcon}><Ionicons name="bookmark-outline" size={26} color="#1d4ed8" /></View>
              <View style={styles.savedBadge}>
                <Ionicons name="checkmark-circle" size={15} color="#166534" />
                <Text style={styles.savedBadgeText}>Save & resume</Text>
              </View>
            </View>
            <Text style={styles.savedTitle}>A pause is part of the journey.</Text>
            <View style={styles.resumePreview}>
              <Ionicons name="time-outline" size={19} color={theme.colors.primary} />
              <Text style={styles.resumeText}>Ready when you are</Text>
            </View>
          </View>
        </>
      )}
    </View>
  );
}

export function WelcomeFlow({ step, onNext, onBack, onSkip }: WelcomeFlowProps) {
  const { width, fontScale } = useWindowDimensions();
  const wide = width >= 800 && fontScale < 1.5;
  const slide = slides[step];
  const nextTitle = step === 0 ? 'Get started' : step === INTRO_STEPS - 1 ? 'Choose my journey' : 'Next';
  const previousStep = useRef(step);

  useEffect(() => {
    if (previousStep.current !== step) {
      AccessibilityInfo.announceForAccessibility(`Introduction, step ${step + 1} of ${INTRO_STEPS}. ${slide.title}`);
      previousStep.current = step;
    }
  }, [step, slide.title]);

  return (
    <Screen key={step} scroll contentStyle={styles.screen}>
      <View style={styles.header}>
        <View style={styles.brand}>
          <View style={styles.brandIcon} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
            <Ionicons name="navigate" size={21} color="#ffffff" />
          </View>
          <Text style={styles.brandName}>K53 RSA</Text>
        </View>
        <TouchableOpacity accessibilityRole="button" onPress={onSkip} style={styles.skip}>
          <Text style={styles.skipText}>Skip intro</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.progressRow}>
        <View style={styles.progressTracks} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" aria-hidden>
          {slides.map((item, index) => (
            <View key={item.eyebrow} style={[styles.progressTrack, index <= step && styles.progressTrackActive]} />
          ))}
        </View>
        <Text style={styles.stepCount} accessibilityLabel={`Introduction, step ${step + 1} of ${INTRO_STEPS}`}>
          0{step + 1} / 0{INTRO_STEPS}
        </Text>
      </View>

      <View style={[styles.body, wide && styles.wideBody]}>
        <View style={[styles.copy, wide && styles.wideCopy]}>
          <Text style={styles.eyebrow}>{slide.eyebrow}</Text>
          <Text accessibilityRole="header" style={[styles.title, wide && styles.wideTitle]}>{slide.title}</Text>
          <Text style={styles.description}>{slide.description}</Text>
          {step === 2 && (
            <View style={styles.deviceNote}>
              <Ionicons name="phone-portrait-outline" size={20} color={theme.colors.muted} />
              <Text style={styles.deviceNoteText}>No account needed. Progress is saved on this device.</Text>
            </View>
          )}
        </View>
        {fontScale < 1.5 && <View style={[styles.artColumn, wide && styles.wideArtColumn]}><IntroductionArt step={step} /></View>}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerHint}>{step === 2 ? 'Next: choose your journey.' : 'A little learning goes a long way.'}</Text>
        <View style={styles.actions}>
          {step > 0 && (
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Previous introduction step" onPress={onBack} style={styles.back}>
              <Ionicons name="arrow-back" size={23} color={theme.colors.text} />
            </TouchableOpacity>
          )}
          <TouchableOpacity accessibilityRole="button" accessibilityLabel={nextTitle} onPress={onNext} style={styles.next}>
            <Text style={styles.nextText}>{nextTitle}</Text>
            <Ionicons name="arrow-forward" size={21} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { maxWidth: 1040, padding: 20, gap: 0 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, flexShrink: 1 },
  brandIcon: { backgroundColor: theme.colors.primary, width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  brandName: { fontSize: 19, fontWeight: '800', color: '#172554', flexShrink: 1 },
  skip: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 8 },
  skipText: { color: theme.colors.muted, fontWeight: '600', fontSize: 14 },
  progressRow: { flexDirection: 'row', gap: 20, alignItems: 'center', marginTop: 20 },
  progressTracks: { flexDirection: 'row', gap: 6, flex: 1 },
  progressTrack: { flex: 1, height: 4, borderRadius: 4, backgroundColor: '#dbe2ed' },
  progressTrackActive: { backgroundColor: theme.colors.primary },
  stepCount: { color: theme.colors.muted, fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  body: { flex: 1, flexDirection: 'column-reverse', justifyContent: 'center', gap: 24, paddingVertical: 24 },
  wideBody: { flexDirection: 'row', alignItems: 'center', gap: 48, paddingVertical: 56 },
  copy: { gap: 12 },
  wideCopy: { flex: 1 },
  eyebrow: { color: theme.colors.primary, fontSize: 12, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  title: { fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -1, color: '#172554' },
  wideTitle: { fontSize: 44, lineHeight: 50 },
  description: { fontSize: 16, lineHeight: 25, color: theme.colors.muted },
  artColumn: { width: '100%', maxWidth: 440, alignSelf: 'center' },
  wideArtColumn: { flex: 1 },
  art: { backgroundColor: '#e9edfc', padding: 22, borderRadius: 28, minHeight: 270, justifyContent: 'center', gap: 16, overflow: 'hidden' },
  darkArt: { backgroundColor: '#172554' },
  greenArt: { backgroundColor: '#e4f1e9' },
  artHeadingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  artCaption: { color: '#334155', fontSize: 10, letterSpacing: 1.4, fontWeight: '800', flexShrink: 1 },
  darkArtCaption: { color: '#bfdbfe', fontSize: 10, letterSpacing: 1.4, fontWeight: '800', flexShrink: 1 },
  routeLine: { position: 'absolute', top: 80, bottom: 48, left: 45, borderLeftWidth: 2, borderColor: '#5670a5', borderStyle: 'dashed' },
  routeStop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  routeIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: '#28447d', alignItems: 'center', justifyContent: 'center' },
  lastStop: { backgroundColor: '#facc15' },
  routeCopy: { flex: 1, gap: 4 },
  routeTitle: { color: '#ffffff', fontSize: 14, fontWeight: '700' },
  routeDetail: { color: '#c5d5ef', fontSize: 12, lineHeight: 17 },
  stopNumber: { color: '#a5bde6', fontSize: 11, fontWeight: '700' },
  topicRow: { flexDirection: 'row', gap: 8 },
  topicCard: { flex: 1, borderRadius: 16, backgroundColor: '#ffffff', paddingVertical: 16, paddingHorizontal: 4, alignItems: 'center', gap: 12 },
  topicIcon: { width: 48, height: 48, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  topicLabel: { fontSize: 12, fontWeight: '700', color: '#172554', textAlign: 'center', alignSelf: 'stretch' },
  reviewCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 16, padding: 14, gap: 10 },
  reviewIcon: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#dcfce7', justifyContent: 'center', alignItems: 'center' },
  cardTitle: { fontSize: 13, fontWeight: '700', color: '#172554', lineHeight: 18 },
  cardDetail: { fontSize: 13, color: theme.colors.muted, lineHeight: 20 },
  savedCard: { backgroundColor: '#ffffff', borderRadius: 20, padding: 18, gap: 14 },
  savedHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  savedIcon: { width: 44, height: 44, backgroundColor: '#eff6ff', borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  savedBadge: { flexDirection: 'row', gap: 4, alignItems: 'center', backgroundColor: '#f0fdf4', borderRadius: 20, padding: 7 },
  savedBadgeText: { color: '#166534', fontSize: 11, fontWeight: '700' },
  savedTitle: { color: '#172554', fontSize: 20, fontWeight: '700', lineHeight: 26 },
  resumePreview: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#eff6ff', padding: 12, borderRadius: 12, gap: 8 },
  resumeText: { color: theme.colors.primary, fontSize: 13, fontWeight: '700', flexShrink: 1 },
  deviceNote: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingTop: 4 },
  deviceNoteText: { flex: 1, color: theme.colors.muted, fontSize: 13, lineHeight: 19 },
  footer: { gap: 12, paddingTop: 8 },
  footerHint: { fontSize: 12, lineHeight: 18, textAlign: 'center', color: theme.colors.muted },
  actions: { flexDirection: 'row', gap: 12, width: '100%', maxWidth: 440, alignSelf: 'center' },
  back: { minWidth: 54, minHeight: 54, borderRadius: 16, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#dbe2ed', justifyContent: 'center', alignItems: 'center' },
  next: { flex: 1, minHeight: 54, borderRadius: 16, backgroundColor: theme.colors.primary, paddingVertical: 15, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 12 },
  nextText: { color: '#ffffff', fontSize: 16, fontWeight: '700', flexShrink: 1 },
});
