import { StyleSheet, Text, View } from 'react-native';

import { DataCard } from '@/components/DeskShell';
import { adminCustomers } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function AdminCustomers() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Customer Directory</Text>
      <Text style={styles.lead}>Demo members across four cities. No live CRM.</Text>
      <DataCard
        title="Members"
        rows={adminCustomers.map((c) => ({
          title: c.name,
          meta: `${c.id} · ${c.city}`,
          right: c.plan,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
