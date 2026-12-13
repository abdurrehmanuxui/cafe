import { StyleSheet, Text, View } from 'react-native';

import { Button, Field, Surface } from '@/components/ui';
import { colors, type } from '@/theme/tokens';

export default function PartnerSettings() {
  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Café Profile & Hours</Text>
      <Text style={styles.lead}>Brew Lab Roastery · Kohinoor City, Faisalabad</Text>
      <Field label="Branch name" value="Brew Lab Roastery" />
      <Field label="Hours" value="7:30 AM – 11:30 PM" />
      <Surface>
        <Text style={styles.name}>Amenities & redemption rules</Text>
        <Text style={styles.lead}>
          Fast Wi-Fi · Power outlets · Patio. Large size is +Rs. 140 at the till —
          not billed through Crema.
        </Text>
      </Surface>
      <Button label="Save Branch Settings" />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  name: { ...type.titleMd, color: colors.light.onSurface, marginBottom: 6 },
});
