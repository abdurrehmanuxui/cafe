import { Ionicons } from '@expo/vector-icons';
import { go } from '@/lib/nav';
import { Image, StyleSheet, Text, View } from 'react-native';

import { HomeBar, Skip, StepDots } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { images } from '@/data/stitch';
import { colors, radius, spacing, type } from '@/theme/tokens';

export default function OnboardingWelcome() {
  return (
    <Screen>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Ionicons name="cafe" size={18} color={colors.white} />
        </View>
        <Text style={styles.brandName}>Crema</Text>
        <View style={{ flex: 1 }} />
        <Skip href="/location" />
      </View>

      <View style={styles.heroWrap}>
        <Image source={{ uri: images.welcome }} style={styles.hero} />
      </View>

      <StepDots step={1} total={4} />
      <Text style={styles.title}>Your coffee ritual, reimagined.</Text>
      <Text style={styles.lead}>
        Discover amazing cafés, enjoy your favorite drinks, and experience more
        with one membership.
      </Text>

      <Button label="Get Started" onPress={() => go('/onboarding-cafes')} />
      <Button
        label="I already have an account"
        variant="secondary"
        onPress={() => go('/sign-in')}
      />
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 8,
  },
  logo: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    ...type.headlineMd,
    color: colors.light.onSurface,
  },
  heroWrap: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
  hero: {
    width: '100%',
    height: 280,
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
