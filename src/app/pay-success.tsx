import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, Surface } from '@/components/ui';
import { formatPkr, plans, type PlanId } from '@/data/catalog';
import { replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function PaySuccess() {
  const params = useLocalSearchParams<{
    plan?: string;
    coffees?: string;
    snacks?: string;
    price?: string;
  }>();
  const { choosePlan } = useAppStore();
  const plan = plans.find((p) => p.id === (params.plan as PlanId)) ?? plans[1];
  const coffees = params.coffees ? Number(params.coffees) : plan.drinks;
  const snacks = params.snacks ? Number(params.snacks) : plan.snacks;
  const price = params.price ? Number(params.price) : plan.price;

  useEffect(() => {
    choosePlan(plan.id, { drinks: coffees, snacks });
  }, [choosePlan, plan.id, coffees, snacks]);

  return (
    <Screen>
      <View style={styles.icon}>
        <Text style={styles.check}>✓</Text>
      </View>
      <Text style={styles.title}>You&apos;re in</Text>
      <Text style={styles.lead}>
        {plan.name} is active. Show a QR pass at any partner café.
      </Text>
      <Surface>
        <Text style={styles.meta}>
          {coffees} coffees · {snacks} snacks · {formatPkr(price)}/month
        </Text>
      </Surface>
      <Button label="Open membership" onPress={() => replace('/(tabs)/membership')} />
      <Button label="Back to Home" variant="secondary" onPress={() => replace('/(tabs)')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.light.tertiaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  check: { fontSize: 36, color: colors.light.onTertiaryContainer },
  title: { ...type.displayLg, color: colors.light.onSurface, textAlign: 'center' },
  lead: { ...type.bodyMd, color: colors.light.onVariant, textAlign: 'center' },
  meta: { ...type.titleSm, color: colors.light.onSurface, textAlign: 'center' },
});
