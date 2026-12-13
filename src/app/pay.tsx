import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { formatPkr, plans, type PlanId } from '@/data/catalog';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

const methods = [
  { id: 'easypaisa', name: 'Easypaisa', hint: 'Demo wallet' },
  { id: 'jazzcash', name: 'JazzCash', hint: 'Demo wallet' },
  { id: 'card', name: 'Debit / credit card', hint: 'Visa, Mastercard' },
  { id: 'paypak', name: 'PayPak', hint: 'Local debit' },
] as const;

export default function PaymentMethods() {
  const params = useLocalSearchParams<{
    plan?: string;
    coffees?: string;
    snacks?: string;
    price?: string;
  }>();
  const plan = plans.find((p) => p.id === (params.plan as PlanId)) ?? plans[1];
  const [method, setMethod] = useState<string>('easypaisa');
  const price = params.price ? Number(params.price) : plan.price;
  const qs = new URLSearchParams({
    plan: plan.id,
    method,
    ...(params.coffees ? { coffees: String(params.coffees) } : {}),
    ...(params.snacks ? { snacks: String(params.snacks) } : {}),
    ...(params.price ? { price: String(params.price) } : {}),
  }).toString();

  return (
    <Screen>
      <PageHeader title="Payment method" onBack={() => router.back()} />
      <Text style={styles.lead}>
        {plan.name} · {formatPkr(price)}/month. No live wallet or card charge in
        this demo.
      </Text>
      {methods.map((m) => {
        const on = method === m.id;
        return (
          <Pressable key={m.id} onPress={() => setMethod(m.id)}>
            <Surface
              style={on ? { borderColor: colors.light.primary, borderWidth: 2 } : undefined}
            >
              <Text style={styles.name}>{m.name}</Text>
              <Text style={styles.meta}>{m.hint}</Text>
            </Surface>
          </Pressable>
        );
      })}
      <Button label="Continue" onPress={() => go(`/pay-confirm?${qs}`)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant, marginTop: 4 },
});
