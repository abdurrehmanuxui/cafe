import { go } from '@/lib/nav';
import { Image, StyleSheet, Text, View } from 'react-native';

import { HomeBar, Skip, StepDots, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { images } from '@/data/stitch';
import { colors, radius, spacing, type } from '@/theme/tokens';

export default function OnboardingCafes() {
  return (
    <Screen>
      <TopRow right={<Skip href="/location" />} back />
      <View style={styles.grid}>
        <Image source={{ uri: images.brewLab }} style={styles.tall} />
        <View style={styles.col}>
          <Image source={{ uri: images.coffeeWagera }} style={styles.short} />
          <Image source={{ uri: images.secondCup }} style={styles.short} />
        </View>
      </View>
      <StepDots step={2} total={4} />
      <Text style={styles.title}>One membership. Endless cafés.</Text>
      <Text style={styles.lead}>
        Discover independent coffee shops and your favorite café brands around
        you—all on a single pass.
      </Text>
      <Button label="Continue" onPress={() => go('/onboarding-benefits')} />
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tall: {
    flex: 1,
    height: 176,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceMid,
  },
  col: {
    flex: 1,
    gap: spacing.sm,
  },
  short: {
    width: '100%',
    height: 84,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceMid,
  },
  title: {
    ...type.displayLg,
    color: colors.light.onSurface,
  },
  lead: {
    ...type.bodyLg,
    color: colors.light.onVariant,
  },
});
