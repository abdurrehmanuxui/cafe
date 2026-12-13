import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { formatPkr, plans } from '@/data/catalog';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function ComparePlans() {
  return (
    <Screen>
      <PageHeader title="Compare Plans" onBack={() => router.back()} />
      <Text style={styles.lead}>
        Coffees, snacks, and monthly PKR — side by side.
      </Text>
      {plans.map((plan) => (
        <Surface key={plan.id}>
          <View style={styles.row}>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.name}>{plan.name}</Text>
              <Text style={styles.meta}>
                {plan.drinks} coffees · {plan.snacks} snacks
              </Text>
            </View>
            <Text style={styles.price}>{formatPkr(plan.price)}</Text>
          </View>
          <Button
            label={`Choose ${plan.name}`}
            variant={plan.featured ? 'primary' : 'secondary'}
            onPress={() => go(`/pay?plan=${plan.id}`)}
          />
        </Surface>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
  },
  name: { ...type.titleMd, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant },
  price: { ...type.titleMd, color: colors.light.onSurface },
});
