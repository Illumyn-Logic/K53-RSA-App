import { useEffect } from 'react';
import { ActivityIndicator, Platform, StyleSheet, Text, View } from 'react-native';
import { Stack, type ErrorBoundaryProps } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { ThemeProvider } from '@/constants/theme';
import { hydrateApp, useAppStore } from '@/store/useAppStore';
import { useStorageUnavailable } from '@/utils/storage';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { SafeAreaRoot } from '@/components/ui/SafeAreaRoot';

if (Platform.OS !== 'web') {
  void SplashScreen.preventAutoHideAsync().catch(() => undefined);
}

export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return (
    <SafeAreaRoot>
      <Screen contentStyle={styles.loading}>
        <Text style={styles.title}>Something went wrong</Text>
        <Text>Please try opening this screen again. Your saved progress stays on this device.</Text>
        <Button title="Try again" onPress={() => { void retry(); }} />
      </Screen>
    </SafeAreaRoot>
  );
}

export default function RootLayout() {
  const ready = useAppStore((state) => state.hasHydrated);
  const storageUnavailable = useStorageUnavailable();
  useEffect(() => { void hydrateApp(); }, []);
  useEffect(() => {
    if (ready && Platform.OS !== 'web') void SplashScreen.hideAsync().catch(() => undefined);
  }, [ready]);

  return (
    <SafeAreaRoot>
      <ThemeProvider>
        <StatusBar style="dark" />
        {!ready ? (
          <View style={styles.loading} accessibilityLabel="Loading saved progress">
            <ActivityIndicator size="large" color="#1d4ed8" />
            <Text>Loading your learning journey...</Text>
          </View>
        ) : (
          <>
            {storageUnavailable && (
              <View style={styles.notice} accessibilityRole="alert">
                <Text style={styles.noticeText}>Device storage is unavailable. Progress in this session may be lost when you close the app.</Text>
              </View>
            )}
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(onboarding)" />
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="test/[id]" />
              <Stack.Screen name="test/results" />
              <Stack.Screen name="exams/index" />
              <Stack.Screen name="exams/[id]" />
              <Stack.Screen name="exams/results" />
              <Stack.Screen name="study/[id]" />
            </Stack>
          </>
        )}
      </ThemeProvider>
    </SafeAreaRoot>
  );
}
const styles = StyleSheet.create({
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 16, padding: 24, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: '700' },
  notice: { backgroundColor: '#fef3c7', padding: 12 },
  noticeText: { color: '#78350f', fontSize: 14 },
});
