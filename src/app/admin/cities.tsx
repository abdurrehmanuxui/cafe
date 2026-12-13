import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { DataCard } from '@/components/DeskShell';
import { cityOps } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function AdminCities() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>City Operations (Pakistan)</Text>
      <Text style={styles.lead}>4 live launch cities · Multan & Rawalpindi on waitlist.</Text>
      <Button label="Launch New City" variant="secondary" />
      <DataCard
        title="Live cities"
        rows={cityOps.map((c) => ({
          title: c.name,
          meta: c.detail,
          right: c.status,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
