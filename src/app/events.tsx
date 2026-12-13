import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { colors, type } from '@/theme/tokens';

export default function Events() {
  return (
    <Screen>
      <PageHeader title="Coffee Events" onBack={() => router.back()} />
      <Text style={styles.title}>Tastings & Workshops</Text>
      <Surface>
        <Text style={styles.name}>V60 Pour-Over Masterclass</Text>
        <Text style={styles.meta}>Brew Lab · Sat 18 Jan · 4:00 PM</Text>
        <Text style={styles.body}>Included for Premium. Coffee Lover waitlist is demo-only.</Text>
        <Button label="Join waitlist" variant="secondary" onPress={() => router.back()} />
      </Surface>
      <Surface>
        <Text style={styles.name}>Single-Origin Ethiopian Cupping</Text>
        <Text style={styles.meta}>Coffee Wagera · Sun 26 Jan · 11:00 AM</Text>
        <Button label="Save seat" variant="secondary" onPress={() => router.back()} />
      </Surface>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  name: { ...type.titleMd, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant, marginVertical: 6 },
  body: { ...type.bodyMd, color: colors.light.onVariant, marginBottom: 12 },
});
