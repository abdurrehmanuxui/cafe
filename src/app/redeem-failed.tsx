import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { go, replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function RedeemFailed() {
  const params = useLocalSearchParams<{
    item?: string;
    cafe?: string;
    drink?: string;
    kind?: string;
  }>();
  const { session } = useAppStore();
  const qs = `item=${params.item ?? ''}&cafe=${params.cafe ?? ''}&drink=${encodeURIComponent(String(params.drink ?? ''))}&kind=${params.kind ?? 'coffee'}`;

  return (
    <Screen>
      <View style={styles.icon}>
        <Text style={styles.bang}>!</Text>
      </View>
      <Text style={styles.title}>QR pass expired</Text>
      <Text style={styles.lead}>
        Each redemption QR is single-use and valid for 5 minutes. No credits were
        deducted from your balance.
      </Text>
      <View style={styles.card}>
        <Text style={styles.meta}>Your balance</Text>
        <Text style={styles.name}>
          {session?.drinksLeft ?? 0} of {session?.drinksTotal ?? 0} coffees still
          available
        </Text>
      </View>
      <Button label="Generate Fresh QR Pass" onPress={() => go(`/pass?${qs}`)} />
      <Button
        label="Back to membership"
        variant="secondary"
        onPress={() => replace('/(tabs)/membership')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.error,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  bang: { fontSize: 36, color: colors.onError, fontWeight: '700' },
  title: { ...type.displayLg, color: colors.light.onSurface, textAlign: 'center' },
  lead: { ...type.bodyMd, color: colors.light.onVariant, textAlign: 'center' },
  card: {
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    borderRadius: 16,
    padding: 16,
  },
  meta: { ...type.labelSm, color: colors.light.onVariant },
  name: { ...type.titleSm, color: colors.light.onSurface, marginTop: 4 },
});
