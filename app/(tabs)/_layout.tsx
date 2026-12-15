import { AppIcon, type K53IconName } from '@/components/ui/AppIcon';
import { theme } from '@/constants/theme';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

const icons = {
  home: 'home', study: 'learn', practice: 'practice', progress: 'progress', profile: 'profile',
} satisfies Record<string, K53IconName>;

export const unstable_settings = { initialRouteName: 'home' };

export default function TabsLayout() {
  return (
    <Tabs screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, size }) => {
        return <AppIcon name={icons[route.name as keyof typeof icons] ?? 'home'} size={size} color={focused ? theme.colors.primary : theme.colors.muted} />;
      },
      tabBarActiveTintColor: '#1d4ed8',
      tabBarInactiveTintColor: '#64748b',
      tabBarStyle: Platform.OS === 'web' ? { height: 64, paddingTop: 4, paddingBottom: 8 } : undefined,
      tabBarLabelStyle: Platform.OS === 'web' ? { fontSize: 12, lineHeight: 16 } : undefined,
      headerShown: false,
    })}>
      <Tabs.Screen name="study" options={{ title: 'Learn' }} />
      <Tabs.Screen name="practice" options={{ title: 'Practice' }} />
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="progress" options={{ title: 'Progress' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
