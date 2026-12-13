import { StyleSheet, Text, View } from 'react-native';

import { DataCard, KpiGrid } from '@/components/DeskShell';
import { adminQueue } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function AdminPayouts() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Payouts & Commissions</Text>
      <Text style={styles.lead}>Crema keeps a demo margin; partners settle weekly in PKR.</Text>
      <KpiGrid
        items={[
          { label: 'Partner payouts MTD', value: 'Rs. 18.7M', hint: '48 cafés' },
          { label: 'Platform commission', value: 'Rs. 8.6M', hint: '31.4% blended' },
        ]}
      />
      <DataCard
        title="Due this cycle"
        rows={adminQueue.map((q) => ({
          title: q.cafe,
          meta: q.city,
          right: q.due,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
