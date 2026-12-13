import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { DataCard } from '@/components/DeskShell';
import { partnerMenu } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function PartnerMenu() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Menu & Subscription Eligibility</Text>
      <Text style={styles.lead}>
        Control which drinks and snacks Crema members can redeem at Brew Lab.
      </Text>
      <Button label="Add Menu Item" variant="secondary" />
      <DataCard
        title="Eligible items"
        rows={partnerMenu.map((m) => ({
          title: m.name,
          meta: `${m.cat} · ${m.credit}`,
          right: `${m.payout} payout`,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
