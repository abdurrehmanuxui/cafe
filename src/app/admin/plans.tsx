import { StyleSheet, Text, View } from 'react-native';

import { DataCard } from '@/components/DeskShell';
import { formatPkr, plans } from '@/data/catalog';
import { colors, type } from '@/theme/tokens';

export default function AdminPlans() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Subscription Plan Tiers</Text>
      <Text style={styles.lead}>Same PKR prices members see in the app.</Text>
      <DataCard
        title="Live plans"
        rows={plans.map((p) => ({
          title: p.name,
          meta: `${p.drinks} coffees · ${p.snacks} snacks`,
          right: `${formatPkr(p.price)}/mo`,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
