import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { Platform } from 'react-native';

const icons = {
  home: ['home-outline', 'home'],
  study: ['book-outline', 'book'],
  practice: ['create-outline', 'create'],
  progress: ['stats-chart-outline', 'stats-chart'],
} as const;

export default function TabsLayout() {
  return (
    <Tabs screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, size }) => {
        const names = icons[route.name as keyof typeof icons] ?? icons.home;
        return <Ionicons name={names[focused ? 1 : 0]} size={size} color={focused ? '#1d4ed8' : '#64748b'} />;
      },
      tabBarActiveTintColor: '#1d4ed8',
      tabBarInactiveTintColor: '#64748b',
      tabBarStyle: Platform.OS === 'web' ? { height: 64, paddingTop: 4, paddingBottom: 8 } : undefined,
      tabBarLabelStyle: Platform.OS === 'web' ? { fontSize: 12, lineHeight: 16 } : undefined,
      headerShown: false,
    })}>
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="study" options={{ title: 'Study' }} />
      <Tabs.Screen name="practice" options={{ title: 'Practice' }} />
      <Tabs.Screen name="progress" options={{ title: 'Progress' }} />
    </Tabs>
  );
}
