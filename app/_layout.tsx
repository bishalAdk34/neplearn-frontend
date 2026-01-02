import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useAuthStore } from '../store/authStore';

export default function RootLayout() {
  const { loadUser } = useAuthStore();

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen 
        name="lesson/[id]" 
        options={{ 
          title: 'Lesson',
          headerBackTitle: 'Back'
        }} 
      />
      <Stack.Screen 
        name="practice/[id]" 
        options={{ 
          title: 'Practice',
          headerBackTitle: 'Back'
        }} 
      />
    </Stack>
  );
}
