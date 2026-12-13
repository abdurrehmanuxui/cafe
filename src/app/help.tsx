import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, MenuRow, PageHeader, Surface } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function Help() {
  return (
    <Screen>
      <PageHeader title="Help & Support" onBack={() => router.back()} />
      <View style={styles.hero}>
        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>Need quick help?</Text>
          <Text style={styles.heroLead}>Average reply under 3 minutes</Text>
        </View>
        <Button label="Live Chat" variant="secondary" onPress={() => go('/notifications')} />
      </View>
      <View style={styles.group}>
        <MenuRow label="Redemption Dispute" onPress={() => go('/history')} />
        <MenuRow label="Refund Request" onPress={() => go('/manage')} />
        <MenuRow label="Report a Café Issue" onPress={() => go('/rate')} />
      </View>
      <Text style={styles.section}>Frequently Asked Questions</Text>
      <Surface>
        <Text style={styles.q}>How does the single-use QR pass work?</Text>
        <Text style={styles.a}>
          Each QR code expires in 5 minutes and deducts 1 credit only after the
          barista scans it.
        </Text>
      </Surface>
      <Surface>
        <Text style={styles.q}>Do unused coffee credits roll over?</Text>
        <Text style={styles.a}>
          Yes, Coffee Lover members roll over up to 2 unused coffee credits each
          month.
        </Text>
      </Surface>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.espresso,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroTitle: { ...type.titleMd, color: colors.white },
  heroLead: { ...type.bodySm, color: colors.warmBeige, marginTop: 4 },
  group: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
  section: { ...type.titleSm, color: colors.light.onSurface },
  q: { ...type.titleSm, color: colors.light.onSurface },
  a: { ...type.bodySm, color: colors.light.onVariant, marginTop: 6 },
});
