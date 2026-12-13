import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { DataCard } from '@/components/DeskShell';
import { partnerStaff } from '@/data/ops';
import { colors, type } from '@/theme/tokens';

export default function PartnerStaff() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Barista & Branch Staff</Text>
      <Text style={styles.lead}>
        Manage who can scan member QR passes and view branch payouts.
      </Text>
      <Button label="Invite Staff Member" variant="secondary" />
      <DataCard
        title="Team"
        rows={partnerStaff.map((s) => ({
          title: s.name,
          meta: `${s.role} · ${s.phone}`,
          right: `${s.scans} scans today`,
        }))}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
});
