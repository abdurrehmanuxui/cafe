import { go } from '@/lib/nav';
import { Image, StyleSheet, Text, View } from 'react-native';

import { HomeBar, Skip, StepDots, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { images } from '@/data/stitch';
import { colors, radius, spacing, type } from '@/theme/tokens';

export default function OnboardingBenefits() {
  return (
    <Screen>
      <TopRow right={<Skip href="/location" />} back />
      <View style={styles.row}>
        <View style={styles.card}>
          <Image source={{ uri: images.spanishLatte }} style={styles.photo} />
          <View style={styles.meta}>
            <Text style={styles.name}>Spanish Latte</Text>
            <View style={styles.amber}>
              <Text style={styles.amberText}>1 Credit</Text>
            </View>
          </View>
        </View>
        <View style={styles.card}>
          <Image source={{ uri: images.croissant }} style={styles.photo} />
          <View style={styles.meta}>
            <Text style={styles.name}>Croissant</Text>
            <View style={styles.green}>
              <Text style={styles.greenText}>1 Snack</Text>
            </View>
          </View>
        </View>
      </View>
      <StepDots step={3} total={4} />
      <Text style={styles.title}>More coffee. More savings.</Text>
      <Text style={styles.lead}>
        Enjoy handcrafted drinks and fresh bakery snacks across multiple cafés
        with one predictable monthly plan.
      </Text>
      <Button label="Continue" onPress={() => go('/onboarding-pass')} />
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  card: {
    flex: 1,
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
  },
  photo: {
    width: '100%',
    height: 192,
    backgroundColor: colors.light.surfaceMid,
  },
  meta: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  name: {
    ...type.labelSm,
    color: colors.light.onSurface,
    flex: 1,
  },
  amber: {
    borderRadius: radius.full,
    backgroundColor: colors.caramel,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  amberText: {
    ...type.labelSm,
    color: colors.espresso,
  },
  green: {
    borderRadius: radius.full,
    backgroundColor: colors.light.tertiaryContainer,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  greenText: {
    ...type.labelSm,
    color: colors.light.onTertiaryContainer,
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
