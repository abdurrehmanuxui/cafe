import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { PageHeader, Surface } from '@/components/ui';
import { colors, type } from '@/theme/tokens';

const badges = [
  { name: 'Early Bird', hint: 'Three morning visits', on: true },
  { name: 'Latte Explorer', hint: 'Tried 4 milk drinks', on: true },
  { name: 'Pastry Pair', hint: 'Coffee + snack same visit', on: true },
  { name: 'Zero-Waste Cup', hint: 'Bring a reusable cup', on: false },
];

export default function Streaks() {
  return (
    <Screen>
      <PageHeader title="Streaks & Badges" onBack={() => router.back()} />
      <View style={styles.hero}>
        <Text style={styles.kicker}>Current streak</Text>
        <Text style={styles.title}>7-Day Ritual</Text>
        <Text style={styles.lead}>Keep a visit each day to hold Gold Bean.</Text>
      </View>
      <Text style={styles.section}>Club Badges (3 / 4)</Text>
      {badges.map((b) => (
        <Surface key={b.name}>
          <Text style={styles.name}>{b.name}</Text>
          <Text style={styles.meta}>
            {b.hint}
            {b.on ? ' · Earned' : ' · Locked'}
          </Text>
        </Surface>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.espresso,
    borderRadius: 16,
    padding: 20,
    gap: 6,
  },
  kicker: { ...type.labelSm, color: colors.caramel },
  title: { ...type.headlineLg, color: colors.white },
  lead: { ...type.bodySm, color: colors.warmBeige },
  section: { ...type.titleSm, color: colors.light.onSurface },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant, marginTop: 4 },
});
