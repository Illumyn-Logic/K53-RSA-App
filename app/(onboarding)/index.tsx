import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';

import { INTRO_STEPS, WelcomeFlow } from '@/components/onboarding/WelcomeFlow';
import { Screen } from '@/components/ui/Screen';
import { learnerRoutes } from '@/utils/learningPath';
import { AppIcon, type K53IconName } from '@/components/ui/AppIcon';

const faqItems = [
  {
    question: "Why you need a learner's licence",
    answer:
      'A learner’s licence proves that you have basic knowledge of a motor vehicle and the rules of the road. If you have a learner’s licence, you may only drive while supervised and accompanied by a licensed driver.',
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
  { title: 'Road Signs', subtitle: 'Understand signs, signals and markings.', icon: 'road-signs', accent: '#1d4ed8', label: 'Step 1' },
  { title: 'Rules of the road', subtitle: 'Build your knowledge of safe road use.', icon: 'road-rules', accent: '#1d4ed8', label: 'Step 2' },
  { title: 'Controls', subtitle: 'Get to know your vehicle’s key controls.', icon: 'vehicle-controls', accent: '#1d4ed8', label: 'Step 3' },
  { title: 'Quick Play', subtitle: 'Check what you remember and review your answers.', icon: 'quick-play', accent: '#1d4ed8', label: 'At any time' },
] satisfies { title: string; subtitle: string; icon: K53IconName; accent: string; label: string }[];

export default function OnboardingScreen() {
  const [introStep, setIntroStep] = useState<number | null>(0);
  const setOnboardingCompleted = useAppStore((state) => state.setOnboardingCompleted);
  const onboardingCompleted = useAppStore((state) => state.onboardingCompleted);
  const setUserProfile = useAppStore((state) => state.setUserProfile);
  const userProfile = useAppStore((state) => state.userProfile);
  const selectedVehicle = useAppStore((state) => state.selectedVehicleType);
  const setVehicleType = useAppStore((state) => state.setVehicleType);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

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

      <View style={styles.routeSection}>
        <Text style={styles.sectionTitle}>What are you preparing for?</Text>
        <Text style={styles.sectionSubtitle}>Choose a route. You can explore another one later.</Text>
        <View style={styles.routeOptions} accessibilityRole="radiogroup" accessibilityLabel="Learner vehicle route">
          {learnerRoutes.map((route) => (
            <TouchableOpacity
              key={route.id}
              accessibilityRole="radio"
              accessibilityLabel={route.label}
              accessibilityState={{ checked: selectedVehicle === route.id }}
              aria-checked={selectedVehicle === route.id}
              onPress={() => setVehicleType(route.id)}
              style={[styles.routeOption, selectedVehicle === route.id && styles.routeOptionActive]}
            >
              <Text style={[styles.routeOptionText, selectedVehicle === route.id && styles.routeOptionTextActive]}>{route.shortLabel}</Text>
              <Text style={[styles.routeOptionMeta, selectedVehicle === route.id && styles.routeOptionMetaActive]}>
                Learner {route.learnerCode}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.faqSection}>
        <Text style={styles.sectionTitle}>Frequently asked questions</Text>
        <Text style={styles.sectionSubtitle}>Learner’s licence FAQ</Text>

        {faqItems.map((item, index) => (
          <TouchableOpacity
            key={item.question}
            accessibilityRole="button"
            accessibilityLabel={item.question}
            accessibilityState={{ expanded: expandedFaq === index }}
            onPress={() => setExpandedFaq(expandedFaq === index ? null : index)}
            style={styles.faqItem}
          >
            <View style={styles.faqHeading}>
              <Text style={styles.faqQuestion}>{item.question}</Text>
              <Text style={styles.faqChevron}>{expandedFaq === index ? '−' : '+'}</Text>
            </View>
            {expandedFaq === index && <Text style={styles.faqAnswer}>{item.answer}</Text>}
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.pathSection}>
        <Text style={styles.sectionTitle}>Suggested learning path</Text>
        <Text style={styles.sectionSubtitle}>A recommendation, not a restriction. You can practise any topic at any time.</Text>

        <View style={styles.pathGrid}>
          {learningCards.map((card) => (
            <View key={card.title} style={[styles.pathCard, { borderColor: card.accent }]} >
              <View style={[styles.pathImage, { backgroundColor: card.accent }]}>
                <AppIcon name={card.icon} size={46} color="#ffffff" />
              </View>
              <Text style={[styles.pathStep, { color: card.accent }]}>{card.label}</Text>
              <Text style={styles.pathLabel}>{card.title}</Text>
              <Text style={styles.pathMeta}>{card.subtitle}</Text>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity accessibilityRole="button" style={styles.primaryButton} onPress={handleFinish} activeOpacity={0.9}>
        <Text style={styles.primaryButtonText}>Continue to learning</Text>
      </TouchableOpacity>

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
    minHeight: 48,
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2f7',
  },
  faqHeading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
    flex: 1,
  },
  faqChevron: {
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: 'center',
    lineHeight: 22,
    backgroundColor: '#eff6ff',
    color: '#2563eb',
    fontWeight: '800',
  },
  faqAnswer: {
    fontSize: 13,
    lineHeight: 18,
    color: '#374151',
  },
  routeSection: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  routeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  routeOption: {
    flex: 1,
    minWidth: 96,
    minHeight: 72,
    borderWidth: 1,
    borderColor: '#dbe2ed',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeOptionActive: {
    backgroundColor: '#eff6ff',
    borderColor: '#2563eb',
  },
  routeOptionText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
    textAlign: 'center',
  },
  routeOptionTextActive: {
    color: '#1d4ed8',
  },
  routeOptionMeta: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 4,
  },
  routeOptionMetaActive: {
    color: '#1d4ed8',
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
  pathStep: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 4,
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
