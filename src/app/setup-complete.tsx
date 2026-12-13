import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';

import { HomeBar } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { replace } from '@/lib/nav';
import { cityName } from '@/data/catalog';
import { images } from '@/data/stitch';
import { useAppStore } from '@/store/AppStore';
import { colors, radius, spacing, type } from '@/theme/tokens';

export default function SetupComplete() {
  const { session, draft } = useAppStore();
  const name = (session?.name || draft.name || 'Alex').split(' ')[0];
  const full = session?.name || draft.name || 'Alex Raza';
  const phone = session?.phone || draft.phone || '+92 300 8492104';
  const city = cityName(session?.city || draft.city);
  const tags = [
    ...(session?.diet.length ? session.diet.slice(0, 2) : draft.diet.slice(0, 2)),
    ...(session?.drinks.length ? session.drinks.slice(0, 1) : draft.drinks.slice(0, 1)),
  ];

  return (
    <Screen>
      <View style={styles.center}>
        <View style={styles.check}>
          <Ionicons name="checkmark-circle" size={34} color={colors.success} />
        </View>
        <Text style={styles.title}>Welcome to Crema, {name}</Text>
        <Text style={styles.lead}>
          Your taste profile is saved. Pick a membership to start redeeming
          across Faisalabad, Lahore, Islamabad, and Karachi.
        </Text>
        <View style={styles.card}>
          <View style={styles.person}>
            <Image source={{ uri: images.portrait }} style={styles.avatar} />
            <View>
              <Text style={styles.full}>{full}</Text>
              <Text style={styles.meta}>
                {phone} · {city}
              </Text>
            </View>
          </View>
          <View style={styles.tags}>
            {tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
      <Button
        label="Choose a Membership"
        onPress={() => replace('/plans')}
      />
      <Button
        label="Browse Cafés First"
        variant="secondary"
        onPress={() => replace('/(tabs)/explore')}
      />
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.xl,
  },
  check: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.light.tertiaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...type.displayLg,
    color: colors.light.onSurface,
    textAlign: 'center',
  },
  lead: {
    ...type.bodyMd,
    color: colors.light.onVariant,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    padding: spacing.md,
    gap: 12,
  },
  person: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.light.surfaceMid,
  },
  full: {
    ...type.titleSm,
    color: colors.light.onSurface,
  },
  meta: {
    ...type.bodySm,
    color: colors.light.onVariant,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: colors.light.surfaceMid,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tagText: {
    ...type.labelSm,
    color: colors.light.onSurface,
  },
});
