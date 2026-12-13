import { Redirect } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';

export default function Index() {
  const onboardingCompleted = useAppStore((state) => state.onboardingCompleted);
  const userProfile = useAppStore((state) => state.userProfile);

  if (!onboardingCompleted) {
    return <Redirect href="/(onboarding)" />;
  }

  if (!userProfile) {
    return <Redirect href="/(onboarding)" />;
  }

  return <Redirect href="/(tabs)/home" />;
}