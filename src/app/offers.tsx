import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function Offers() {
  return (
    <Screen>
      <PageHeader title="Seasonal Offers" onBack={() => router.back()} />
      <Surface>
        <Text style={styles.hero}>Morning Croissant + Cappuccino</Text>
        <Text style={styles.meta}>1 coffee credit + 1 snack credit · valid until 11 AM</Text>
        <Button label="Claim Morning Pairing" onPress={() => go('/product/cappuccino')} />
      </Surface>
      <Text style={styles.section}>More Member Perks</Text>
      <Surface>
        <Text style={styles.name}>2x Points on Iced Lattes</Text>
        <Text style={styles.meta}>This week at Brew Lab and Second Cup</Text>
      </Surface>
      <Surface>
        <Text style={styles.name}>Weekend 4-Pack Top-Up</Text>
        <Text style={styles.meta}>Add 4 extra coffees for Rs. 1,499</Text>
      </Surface>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { ...type.headlineMd, color: colors.light.onSurface, marginBottom: 8 },
  section: { ...type.titleSm, color: colors.light.onSurface },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant, marginBottom: 12 },
});
