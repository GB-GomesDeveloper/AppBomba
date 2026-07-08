import { Stack, Tabs } from 'expo-router';
import React from 'react';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

// Preciso entender isso

  return (
    <Stack screenOptions={{headerShown: false}} />
    // <Tabs
    //   screenOptions={{
    //     tabBarActiveTintColor: colorScheme === 'dark' ? Colors.dark.tint : Colors.light.tint,
    //     headerShown: false
    //   }}>
    //   <Tabs.Screen
    //     name="index"
    //     options={{
    //       title: 'Início'
    //     }}
    //   />
    //   <Tabs.Screen
    //     name="explore"
    //     options={{
    //       title: 'Explore'
    //     }}
    //   />
    //   <Tabs.Screen
    //     name="teste"
    //     options={{
    //       title: 'Explore2'
    //     }}
    //   />
    // </Tabs>
  );
}
