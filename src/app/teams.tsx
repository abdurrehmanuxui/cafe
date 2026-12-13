import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, fonts, type } from '@/theme/tokens';

export default function Teams() {
  return (
    <Screen>
      <PageHeader title="Crema for Teams" onBack={() => router.back()} />
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Fuel your team across 48+ cafés</Text>
        <Text style={styles.heroLead}>
          Seats billed in PKR. Quote request is a demo — no invoice is created.
        </Text>
      </View>
      <Text style={styles.section}>Team Packages</Text>
      <Surface>
        <Text style={styles.name}>Studio Team (5–15 seats)</Text>
        <Text style={styles.price}>Rs. 3,499/seat</Text>
      </Surface>
      <Surface>
        <Text style={styles.name}>Growth Office (16+ seats)</Text>
        <Text style={styles.price}>Rs. 2,999/seat</Text>
      </Surface>
      <Button label="Request Team Quote" onPress={() => go('/help')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.espresso,
    borderRadius: 16,
    padding: 20,
    gap: 8,
  },
  heroTitle: { ...type.headlineLg, color: colors.white },
  heroLead: { ...type.bodySm, color: colors.warmBeige },
  section: { ...type.titleSm, color: colors.light.onSurface },
  name: { ...type.titleMd, color: colors.light.onSurface },
  price: {
    ...type.titleSm,
    fontFamily: fonts.mono,
    color: colors.light.onSurface,
    marginTop: 6,
  },
});
