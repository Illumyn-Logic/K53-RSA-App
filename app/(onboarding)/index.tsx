import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';

import { INTRO_STEPS, WelcomeFlow } from '@/components/onboarding/WelcomeFlow';
import { Screen } from '@/components/ui/Screen';

const faqItems = [
  {
    question: "Why you need a learner's licence",
    answer:
      'A learner’s licence proves that you have basic knowledge of a motor vehicle and the rules of the road. Learner car and heavy-vehicle drivers need a licensed supervisor. Code 1 motorcycle learners may ride without a supervisor, but may not carry passengers.',
  },
  {
    question: 'How long is a learner’s licence valid for in South Africa?',
    answer: 'A learner’s licence is valid for 24 months and cannot be extended.',
  },
  {
    question: 'How many licence categories are available and what are the age requirements?',
    answer:
      'Code 1: motorcycle/tricycle/quadrucycle, 16+ for up to 125 cc and 18+ for over 125 cc. Code 2: light motor vehicles up to 3500 kg, 17+. Code 3: heavy vehicles above 3500 kg, 18+.',
  },
  {
    question: 'How can I apply?',
    answer:
      'Apply online via the NATIS portal or visit the nearest driving licensing test centre (DLTC) to book your application and test date.',
  },
  {
    question: 'What documents are required?',
    answer:
      'Identity document, photos, booking fee, proof of postal and residential address, and an affidavit or ward councillor letter when required.',
  },
  {
    question: 'Which form do I need to complete?',
    answer:
      'Complete the LL1 learner’s licence form. If you are 65 or older, you must also complete the MC medical certificate form.',
  },
  {
    question: 'What other checks are needed at the DLTC?',
    answer: 'You must complete an eye test at the DLTC or through a qualified optometrist.',
  },
  {
    question: 'What should I study?',
    answer: 'Study the rules of the road, vehicle controls or motorcycle controls, and road signs and markings.',
  },
  {
    question: 'Which documents do I bring on test day?',
    answer: 'Bring your booking receipt, ID document, pen and pencil.',
  },
  {
    question: 'How long does it take to get a learner’s licence?',
    answer: 'The learner’s licence is usually issued the same day if you pass and pay the required issuing fee.',
  },
];

const learningCards = [
  { title: 'Road Signs', subtitle: 'Understand sign shapes, colours and meanings.', icon: '🛑', accent: '#1d4ed8' },
  { title: 'Rules of the road', subtitle: 'Build your knowledge of safe road use.', icon: '🚦', accent: '#0ea5e9' },
  { title: 'Controls', subtitle: 'Get to know your vehicle’s key controls.', icon: '🛞', accent: '#2563eb' },
  { title: 'Practice Test', subtitle: 'Start with a timed check.', icon: '📝', accent: '#0891b2' },
];

export default function OnboardingScreen() {
  const [introStep, setIntroStep] = useState<number | null>(0);
  const setOnboardingCompleted = useAppStore((state) => state.setOnboardingCompleted);
  const onboardingCompleted = useAppStore((state) => state.onboardingCompleted);
  const setUserProfile = useAppStore((state) => state.setUserProfile);
  const userProfile = useAppStore((state) => state.userProfile);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (introStep === 0) return false;
      setIntroStep(introStep === null ? INTRO_STEPS - 1 : introStep - 1);
      return true;
    });
    return () => subscription.remove();
  }, [introStep]);

  const handleSelectProfile = (profile: 'learner' | 'driver') => {
    setUserProfile(profile);
  };

  const handleFinish = () => {
    const selectedProfile = userProfile ?? 'learner';
    setUserProfile(selectedProfile);
    setOnboardingCompleted(true);
  };

  if (onboardingCompleted && userProfile) {
    return <Redirect href="/(tabs)/home" />;
  }

  if (introStep !== null) {
    return (
      <WelcomeFlow
        step={introStep}
        onNext={() => setIntroStep(introStep < INTRO_STEPS - 1 ? introStep + 1 : null)}
        onBack={() => setIntroStep(Math.max(0, introStep - 1))}
        onSkip={() => setIntroStep(null)}
      />
    );
  }

  return (
    <Screen scroll>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel="Back to introduction" onPress={() => setIntroStep(INTRO_STEPS - 1)} style={styles.introBack}>
        <Text style={styles.introBackText}>← Back to introduction</Text>
      </TouchableOpacity>
      <Text style={styles.eyebrow}>Your route</Text>
      <Text accessibilityRole="header" style={styles.title}>Choose your journey</Text>

      <View style={styles.profileRow}>
        <TouchableOpacity
          accessibilityRole="radio"
          accessibilityState={{ selected: !userProfile || userProfile === 'learner' }}
          activeOpacity={0.9}
          onPress={() => handleSelectProfile('learner')}
          style={[styles.profileCard, (!userProfile || userProfile === 'learner') && styles.profileCardActive]}
        >
          <Text style={styles.profileTitle}>Learner’s Licence</Text>
          <Text style={styles.profileSubtitle}>Start from the beginning and build confidence.</Text>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="radio"
          accessibilityState={{ disabled: true }}
          activeOpacity={0.85}
          onPress={() => handleSelectProfile('driver')}
          style={[styles.profileCard, styles.profileCardDisabled, userProfile === 'driver' && styles.profileCardActive]}
          disabled
        >
          <Text style={styles.profileTitle}>Driver Licence</Text>
          <Text style={styles.profileSubtitle}>Coming soon</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity accessibilityRole="button" style={styles.primaryButton} onPress={handleFinish} activeOpacity={0.9}>
        <Text style={styles.primaryButtonText}>Continue to learning</Text>
      </TouchableOpacity>

      <View style={styles.faqSection}>
        <Text style={styles.sectionTitle}>Frequently asked questions</Text>
        <Text style={styles.sectionSubtitle}>Learner’s licence FAQ</Text>

        {faqItems.map((item) => (
          <View key={item.question} style={styles.faqItem}>
            <Text style={styles.faqQuestion}>{item.question}</Text>
            <Text style={styles.faqAnswer}>{item.answer}</Text>
          </View>
        ))}
      </View>

      <View style={styles.pathSection}>
        <Text style={styles.sectionTitle}>Suggested learning path</Text>

        <View style={styles.pathGrid}>
          {learningCards.map((card) => (
            <View key={card.title} style={[styles.pathCard, { borderColor: card.accent }]} >
              <View style={[styles.pathImage, { backgroundColor: card.accent }]}>
                <Text style={styles.pathIcon}>{card.icon}</Text>
              </View>
              <Text style={styles.pathLabel}>{card.title}</Text>
              <Text style={styles.pathMeta}>{card.subtitle}</Text>
            </View>
          ))}
        </View>
      </View>

    </Screen>
  );
}

const styles = StyleSheet.create({
  introBack: {
    minHeight: 48,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  introBackText: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 32,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#2563eb',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 18,
  },
  profileRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  profileCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#dbeafe',
    padding: 18,
    minHeight: 120,
    justifyContent: 'center',
  },
  profileCardDisabled: {
    opacity: 0.5,
    backgroundColor: '#e5e7eb',
    borderColor: '#d1d5db',
  },
  profileCardActive: {
    borderColor: '#2563eb',
    backgroundColor: '#eff6ff',
  },
  profileTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  profileSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    color: '#4b5563',
  },
  faqSection: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#4b5563',
    marginBottom: 14,
  },
  faqItem: {
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2f7',
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  faqAnswer: {
    fontSize: 13,
    lineHeight: 18,
    color: '#374151',
  },
  pathSection: {
    marginBottom: 20,
  },
  pathGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 8,
  },
  pathCard: {
    width: '47%',
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 2,
    padding: 12,
    minHeight: 180,
  },
  pathImage: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  pathIcon: {
    fontSize: 46,
    color: '#fff',
  },
  pathLabel: {
    fontSize: 17,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 6,
  },
  pathMeta: {
    fontSize: 12,
    lineHeight: 18,
    color: '#4b5563',
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
