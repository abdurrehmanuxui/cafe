import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { useAppStore } from '@/store/AppStore';
import { colors, fonts, type } from '@/theme/tokens';

export default function Referral() {
  const { session } = useAppStore();
  const code = `${(session?.name.split(' ')[0] ?? 'ALEX').toUpperCase()}-CREMA-PK`;

  return (
    <Screen>
      <PageHeader title="Invite Friends" onBack={() => router.back()} />
      <Text style={styles.display}>Give a week of coffee. Get a week back.</Text>
      <Text style={styles.lead}>
        Friends get 7 days of Coffee Lover. You get 2 bonus credits when they pay.
        Demo only — nothing is sent.
      </Text>
      <View style={styles.codeBox}>
        <Text style={styles.code}>{code}</Text>
      </View>
      <Surface>
        <Text style={styles.name}>Referral Progress</Text>
        <Text style={styles.meta}>1 of 3 friends joined this month</Text>
      </Surface>
      <Button label="Invite Friends" onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  display: { ...type.displayLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  codeBox: {
    backgroundColor: colors.espresso,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  code: { ...type.titleMd, fontFamily: fonts.mono, color: colors.white },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant, marginTop: 4 },
});
