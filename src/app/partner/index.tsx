import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { DataCard, KpiGrid } from '@/components/DeskShell';
import { partnerKpis, partnerRedemptions } from '@/data/ops';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function PartnerHome() {
  return (
    <View style={{ gap: 16 }}>
      <View style={styles.head}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Partner Overview</Text>
          <Text style={styles.lead}>
            Live subscription redemptions and payouts for January 2026
          </Text>
        </View>
        <Button label="Scan Member QR" onPress={() => go('/partner/scanner')} />
      </View>
      <KpiGrid items={partnerKpis} />
      <DataCard
        title="Recent QR Redemptions"
        rows={partnerRedemptions.map((r) => ({
          title: r.item,
          meta: `${r.time} · ${r.id}`,
          right: `${r.payout} · ${r.status}`,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant, marginTop: 4 },
});
