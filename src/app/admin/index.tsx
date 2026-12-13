import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { DataCard, KpiGrid } from '@/components/DeskShell';
import { adminKpis, adminQueue } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function AdminHome() {
  return (
    <View style={{ gap: 16 }}>
      <View style={styles.head}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Platform Operations</Text>
          <Text style={styles.lead}>
            Faisalabad, Lahore, Islamabad & Karachi · January 2026
          </Text>
        </View>
        <Button label="Export Report" variant="secondary" />
      </View>
      <KpiGrid items={adminKpis} />
      <DataCard
        title="Partner Onboarding & Settlement Queue"
        rows={adminQueue.map((q) => ({
          title: q.cafe,
          meta: `${q.city} · ${q.mtd} redemptions MTD`,
          right: `${q.due} · ${q.status}`,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant, marginTop: 4 },
});
