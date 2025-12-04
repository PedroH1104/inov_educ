import { Tabs } from 'expo-router';
import { BookOpen, Pencil } from "lucide-react-native";
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Gerador',
          tabBarIcon: ({ color, size }) => (
            <Pencil color={color} size={size} strokeWidth={2.3} />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Guia',
          tabBarIcon: ({ color, size }) => (
            <BookOpen color={color} size={size} strokeWidth={2.3} />
          ),
        }}
      />
    </Tabs>
  );
}
