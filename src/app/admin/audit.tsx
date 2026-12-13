import { StyleSheet, Text, View } from 'react-native';

import { DataCard } from '@/components/DeskShell';
import { auditLogs } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function AdminAudit() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>System Audit Logs</Text>
      <Text style={styles.lead}>Who changed plans, partners, and settlements.</Text>
      <DataCard
        title="Recent"
        rows={auditLogs.map((a) => ({
          title: a.action,
          meta: `${a.at} · ${a.actor}`,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
