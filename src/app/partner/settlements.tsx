import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { KpiGrid } from '@/components/DeskShell';
import { Surface } from '@/components/ui';
import { colors, type } from '@/theme/tokens';

export default function PartnerSettlements() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Payouts & Settlements</Text>
      <Text style={styles.lead}>Weekly partner payouts in PKR. Bank update is a demo.</Text>
      <KpiGrid
        items={[
          { label: 'Pending', value: 'Rs. 34,200', hint: 'Next payout: 15 Jan' },
          { label: 'Paid this year', value: 'Rs. 412,800', hint: 'Meezan Bank Limited' },
        ]}
      />
      <Surface>
        <Text style={styles.name}>Meezan Bank Limited</Text>
        <Text style={styles.lead}>PK12MEZN0000001234567890 · Brew Lab Roastery</Text>
      </Surface>
      <Button label="Update Bank Account" variant="secondary" />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  name: { ...type.titleMd, color: colors.light.onSurface },
});
