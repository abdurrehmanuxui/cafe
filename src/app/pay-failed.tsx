import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function PayFailed() {
  const params = useLocalSearchParams<{
    plan?: string;
    method?: string;
    coffees?: string;
    snacks?: string;
    price?: string;
  }>();
  const qs = new URLSearchParams({
    plan: String(params.plan ?? 'coffee-lover'),
    method: String(params.method ?? 'easypaisa'),
    coffees: String(params.coffees ?? '8'),
    snacks: String(params.snacks ?? '2'),
    price: String(params.price ?? '3999'),
  }).toString();

  return (
    <Screen>
      <View style={styles.icon}>
        <Text style={styles.bang}>!</Text>
      </View>
      <Text style={styles.title}>Payment didn&apos;t go through</Text>
      <Text style={styles.lead}>
        Demo failure only. No credits were added. Try another method or retry.
      </Text>
      <Button label="Try again" onPress={() => go(`/pay-processing?${qs}`)} />
      <Button label="Change payment method" variant="secondary" onPress={() => go(`/pay?${qs}`)} />
      <Button label="Cancel" variant="ghost" onPress={() => router.back()} />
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
});
