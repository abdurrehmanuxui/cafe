import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { PageHeader, Surface } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

const items = [
  {
    title: '2 credits expire in 3 days',
    body: 'Use them this week so they don’t lapse.',
    to: '/(tabs)/explore',
  },
  {
    title: 'New at Brew Lab Roastery',
    body: 'Iced Spanish Latte is back on the board.',
    to: '/cafe/brew-lab',
  },
  {
    title: 'Earned 25 reward points',
    body: 'Your last redemption landed in Gold Bean.',
    to: '/(tabs)/rewards',
  },
  {
    title: 'Your November Recap is ready',
    body: 'See cups, spend, and favourite drink.',
    to: '/recap',
  },
];

export default function Notifications() {
  return (
    <Screen>
      <PageHeader title="Notifications" onBack={() => router.back()} />
      {items.map((n) => (
        <Pressable key={n.title} onPress={() => go(n.to)}>
          <Surface>
            <View style={{ gap: 4 }}>
              <Text style={styles.title}>{n.title}</Text>
              <Text style={styles.body}>{n.body}</Text>
            </View>
          </Surface>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...type.titleSm, color: colors.light.onSurface },
  body: { ...type.bodySm, color: colors.light.onVariant },
});
