import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { replace } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function PayProcessing() {
  const params = useLocalSearchParams<{
    plan?: string;
    method?: string;
    coffees?: string;
    snacks?: string;
    price?: string;
    fail?: string;
  }>();

  useEffect(() => {
    const t = setTimeout(() => {
      const qs = new URLSearchParams({
        plan: String(params.plan ?? 'coffee-lover'),
        method: String(params.method ?? 'easypaisa'),
        coffees: String(params.coffees ?? '8'),
        snacks: String(params.snacks ?? '2'),
        price: String(params.price ?? '3999'),
      }).toString();
      if (params.fail === '1') replace(`/pay-failed?${qs}`);
      else replace(`/pay-success?${qs}`);
    }, 1800);
    return () => clearTimeout(t);
  }, [params]);

  return (
    <Screen scroll={false}>
      <ActivityIndicator size="large" color={colors.caramel} />
      <Text style={styles.title}>Processing payment</Text>
      <Text style={styles.lead}>
        Talking to a demo gateway. Nothing is charged in PKR.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface, textAlign: 'center' },
  lead: { ...type.bodyMd, color: colors.light.onVariant, textAlign: 'center' },
});
