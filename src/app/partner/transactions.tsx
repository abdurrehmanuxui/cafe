import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { DataCard } from '@/components/DeskShell';
import { partnerRedemptions } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function PartnerTransactions() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Redemption Transactions</Text>
      <Text style={styles.lead}>Kohinoor branch · January 2026. Export is a demo.</Text>
      <Button label="Export CSV" variant="secondary" />
      <DataCard
        title="Today"
        rows={partnerRedemptions.map((r) => ({
          title: r.item,
          meta: `${r.id} · ${r.time}`,
          right: r.payout,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
