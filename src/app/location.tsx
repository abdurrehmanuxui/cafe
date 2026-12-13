import { Ionicons } from '@expo/vector-icons';
import { go } from '@/lib/nav';
import { StyleSheet, Text, View } from 'react-native';

import { HomeBar } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button, Chip } from '@/components/ui';
import { cities } from '@/data/catalog';
import { useAppStore } from '@/store/AppStore';
import { colors, radius, spacing, type } from '@/theme/tokens';

export default function Location() {
  const { draft, setDraft, setCity } = useAppStore();

  const goNext = () => go('/taste');

  return (
    <Screen>
      <View style={styles.hero}>
        <View style={styles.ring}>
          <View style={styles.pin}>
            <Ionicons name="location" size={32} color={colors.caramel} />
          </View>
        </View>
        <Text style={styles.title}>Find great coffee near you.</Text>
        <Text style={styles.lead}>
          Allow location access to discover participating cafés nearby, see
          walking distance, and check live opening hours.
        </Text>
        <View style={styles.lock}>
          <Ionicons name="lock-closed" size={20} color={colors.darkMocha} />
          <Text style={styles.lockText}>
            Your location is only used to show nearby cafés across Faisalabad,
            Lahore, Islamabad, and Karachi.
          </Text>
        </View>
        <View style={styles.chips}>
          {cities.map((city) => (
            <Chip
              key={city.id}
              label={city.name}
              active={draft.city === city.id}
              onPress={() => {
                setDraft({ city: city.id });
                setCity(city.id);
              }}
            />
          ))}
        </View>
      </View>
      <Button
        label="Enable Location"
        onPress={() => {
          setDraft({ city: draft.city || 'faisalabad' });
          goNext();
        }}
      />
      <Button
        label="Enter Location Manually"
        variant="secondary"
        onPress={goNext}
      />
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.xl,
  },
  ring: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: colors.light.surfaceMid,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pin: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...type.displayLg,
    color: colors.light.onSurface,
    textAlign: 'center',
  },
  lead: {
    ...type.bodyLg,
    color: colors.light.onVariant,
    textAlign: 'center',
  },
  lock: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    width: '100%',
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    borderRadius: radius.xl,
    padding: spacing.md,
  },
  lockText: {
    ...type.bodySm,
    color: colors.light.onVariant,
    flex: 1,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
});
