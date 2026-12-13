import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { formatPkr, plans, type PlanId } from '@/data/catalog';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function PayConfirm() {
  const params = useLocalSearchParams<{
    plan?: string;
    method?: string;
    coffees?: string;
    snacks?: string;
    price?: string;
  }>();
  const plan = plans.find((p) => p.id === (params.plan as PlanId)) ?? plans[1];
  const price = params.price ? Number(params.price) : plan.price;
  const coffees = params.coffees ? Number(params.coffees) : plan.drinks;
  const snacks = params.snacks ? Number(params.snacks) : plan.snacks;
  const method = params.method ?? 'easypaisa';
  const qs = new URLSearchParams({
    plan: plan.id,
    method,
    coffees: String(coffees),
    snacks: String(snacks),
    price: String(price),
  }).toString();

  return (
    <Screen>
      <PageHeader title="Confirm payment" onBack={() => router.back()} />
      <Surface>
        <View style={{ gap: 8 }}>
          <Text style={styles.name}>{plan.name}</Text>
          <Text style={styles.meta}>
            {coffees} coffees · {snacks} snacks
          </Text>
          <Text style={styles.price}>{formatPkr(price)}</Text>
          <Text style={styles.meta}>Pay with {method}</Text>
        </View>
      </Surface>
      <Button label={`Pay ${formatPkr(price)}`} onPress={() => go(`/pay-processing?${qs}`)} />
      <Button
        label="Simulate failed payment"
        variant="ghost"
        onPress={() => go(`/pay-processing?${qs}&fail=1`)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: { ...type.titleLg, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant },
  price: { ...type.headlineMd, color: colors.light.onSurface },
});
