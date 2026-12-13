import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, IconButton, Surface } from '@/components/ui';
import { cafes, menuForCafe } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, fonts, radius, spacing, type } from '@/theme/tokens';

export default function Redeem() {
  const { id, drink } = useLocalSearchParams<{ id: string; drink?: string }>();
  const cafe = cafes.find((c) => c.id === id);
  const { session } = useAppStore();
  const menuItem = menuForCafe(cafe?.id ?? '').find((d) =>
    drink ? d.name === drink : d.eligible,
  );
  const drinkName = menuItem?.name ?? drink ?? 'Drink';

  if (!cafe) {
    return (
      <Screen>
        <Text style={styles.title}>Café not found</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <IconButton
        name="chevron-back"
        accessibilityLabel="Go back"
        onPress={() => router.back()}
      />
      <Text style={styles.kicker}>{cafe.name}</Text>
      <Text style={styles.title}>Redeem this drink</Text>
      <Text style={styles.lead}>
        Open a single-use QR pass. The barista scan deducts one credit.
      </Text>
      <Surface>
        <View style={{ gap: spacing.md }}>
          <Text style={styles.drink}>{drinkName}</Text>
          <View style={styles.codeBox}>
            <Text style={styles.mono}>{session?.membershipId}</Text>
          </View>
          <Text style={styles.meta}>
            {session?.planId
              ? `${session.drinksLeft} drinks left this month`
              : 'Choose a plan before redeeming'}
          </Text>
        </View>
      </Surface>
      <Button
        label={session?.planId ? 'Open QR pass' : 'Choose a plan'}
        disabled={session?.paused}
        onPress={() => {
          if (!session?.planId) {
            go('/plans');
            return;
          }
          go(
            `/pass?item=${menuItem?.id ?? ''}&cafe=${cafe.id}&drink=${encodeURIComponent(drinkName)}`,
          );
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: {
    ...type.labelLg,
    color: colors.caramel,
  },
  title: {
    ...type.headlineMd,
    color: colors.light.onSurface,
  },
  lead: {
    ...type.bodyMd,
    color: colors.light.onVariant,
  },
  drink: {
    ...type.titleLg,
    color: colors.light.onSurface,
  },
  codeBox: {
    borderRadius: radius.DEFAULT,
    backgroundColor: colors.light.surfaceMid,
    padding: spacing.md,
  },
  mono: {
    ...type.monoMd,
    fontFamily: fonts.mono,
    color: colors.light.onSurface,
    textAlign: 'center',
  },
  meta: {
    ...type.bodySm,
    color: colors.light.onVariant,
  },
});
