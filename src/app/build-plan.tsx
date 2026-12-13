import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { formatPkr } from '@/data/catalog';
import { go } from '@/lib/nav';
import { colors, radius, type } from '@/theme/tokens';

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <View style={styles.stepRow}>
      <Text style={styles.stepLabel}>{label}</Text>
      <View style={styles.stepper}>
        <Pressable
          accessibilityRole="button"
          onPress={() => onChange(Math.max(min, value - 1))}
          style={styles.stepBtn}
        >
          <Text style={styles.stepBtnText}>−</Text>
        </Pressable>
        <Text style={styles.stepValue}>{value}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => onChange(Math.min(max, value + 1))}
          style={styles.stepBtn}
        >
          <Text style={styles.stepBtnText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function BuildPlan() {
  const [coffees, setCoffees] = useState(8);
  const [snacks, setSnacks] = useState(2);
  const price = coffees * 449 + snacks * 199;

  return (
    <Screen>
      <PageHeader title="Build Your Own" onBack={() => router.back()} />
      <Text style={styles.lead}>
        Mix coffees and snacks. Price is a demo estimate in PKR.
      </Text>
      <Surface>
        <Stepper label="Coffees / month" value={coffees} min={3} max={20} onChange={setCoffees} />
        <Stepper label="Snacks / month" value={snacks} min={0} max={8} onChange={setSnacks} />
      </Surface>
      <Surface>
        <Text style={styles.meta}>Estimated monthly</Text>
        <Text style={styles.price}>{formatPkr(price)}</Text>
      </Surface>
      <Button
        label="Continue to payment"
        onPress={() =>
          go(`/pay?plan=coffee-lover&coffees=${coffees}&snacks=${snacks}&price=${price}`)
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  meta: { ...type.labelSm, color: colors.light.onVariant },
  price: { ...type.headlineMd, color: colors.light.onSurface, marginTop: 4 },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  stepLabel: { ...type.titleSm, color: colors.light.onSurface },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepBtn: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.light.surfaceMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBtnText: { ...type.titleMd, color: colors.light.onSurface },
  stepValue: { ...type.titleMd, color: colors.light.onSurface, minWidth: 28, textAlign: 'center' },
});
