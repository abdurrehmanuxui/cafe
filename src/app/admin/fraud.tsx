import { StyleSheet, Text, View } from 'react-native';

import { DataCard } from '@/components/DeskShell';
import { fraudLogs } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function AdminFraud() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Fraud & QR Security Logs</Text>
      <Text style={styles.lead}>
        Duplicate scans, geo-mismatches, and expired tokens. 99.94% clean scans in the
        Stitch spec.
      </Text>
      <DataCard
        title="Flagged events"
        rows={fraudLogs.map((f) => ({
          title: f.signal,
          meta: `${f.at} · ${f.id} · ${f.cafe}`,
          right: f.resolution,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
