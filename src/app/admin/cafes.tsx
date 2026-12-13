import { StyleSheet, Text, View } from 'react-native';

import { DataCard } from '@/components/DeskShell';
import { cafes, cityName } from '@/data/catalog';
import { colors, type } from '@/theme/tokens';

export default function AdminCafes() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Partner Cafés & Onboarding</Text>
      <Text style={styles.lead}>48 partners in the Stitch spec — this demo lists the catalog set.</Text>
      <DataCard
        title="Network"
        rows={cafes.map((c) => ({
          title: c.name,
          meta: `${cityName(c.city)} · ${c.neighborhood}`,
          right: c.open ? 'Live' : 'Closed',
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
