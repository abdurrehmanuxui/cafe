import { go } from '@/lib/nav';
import { StyleSheet, Text, View } from 'react-native';

import { HomeBar, StepDots, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { colors, fonts, radius, spacing, type } from '@/theme/tokens';

export default function OnboardingPass() {
  return (
    <Screen>
      <TopRow back />
      <View style={styles.pass}>
        <View style={styles.passTop}>
          <Text style={styles.passTitle}>Crema Pass</Text>
          <View style={styles.tier}>
            <Text style={styles.tierText}>Coffee Lover</Text>
          </View>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Coffees</Text>
            <Text style={styles.statValue}>8 / mo</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statLabel}>Snacks</Text>
            <Text style={styles.statValue}>2 / mo</Text>
          </View>
        </View>
        <View style={styles.passFoot}>
          <Text style={styles.passMeta}>48+ Partner Cafés</Text>
          <Text style={styles.passPrice}>Rs. 3,999/mo</Text>
        </View>
      </View>
      <StepDots step={4} total={4} />
      <Text style={styles.title}>Your daily coffee, made better.</Text>
      <Text style={styles.lead}>
        Choose a plan that fits your lifestyle and unlock exclusive member
        rewards at every stop.
      </Text>
      <Button label="Find My Coffee" onPress={() => go('/location')} />
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  pass: {
    backgroundColor: colors.espresso,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.coffee,
  },
  passTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  passTitle: {
    ...type.headlineMd,
    color: colors.white,
  },
  tier: {
    backgroundColor: colors.caramel,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tierText: {
    ...type.labelSm,
    color: colors.espresso,
  },
  stats: {
    flexDirection: 'row',
    gap: 12,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.darkMocha,
    borderRadius: radius.DEFAULT,
    padding: 12,
  },
  statLabel: {
    ...type.labelSm,
    color: colors.warmBeige,
  },
  statValue: {
    ...type.titleLg,
    color: colors.white,
    fontVariant: ['tabular-nums'],
  },
  passFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  passMeta: {
    ...type.bodySm,
    color: colors.warmBeige,
  },
  passPrice: {
    ...type.bodySm,
    color: colors.warmBeige,
    fontFamily: fonts.mono,
    fontVariant: ['tabular-nums'],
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
