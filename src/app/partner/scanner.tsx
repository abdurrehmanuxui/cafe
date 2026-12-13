import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button, Field, Surface } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, radius, type } from '@/theme/tokens';

export default function PartnerScanner() {
  const [code, setCode] = useState('');

  return (
    <View style={{ gap: 16 }}>
      <Text style={styles.title}>Counter QR Scanner</Text>
      <Text style={styles.lead}>
        Scan a member pass or enter a redemption code at the POS. Demo only — no
        camera is used.
      </Text>
      <View style={styles.frame}>
        <View style={styles.line} />
        <Text style={styles.frameHint}>Hold the member&apos;s Crema QR pass in the frame</Text>
      </View>
      <Surface>
        <Field
          label="Member Pass ID"
          value={code}
          onChangeText={setCode}
          placeholder="CRM-8492-PK"
        />
        <Button label="Verify & Redeem" onPress={() => go('/partner-ok')} />
      </Surface>
      <Surface>
        <Text style={styles.name}>Last verified</Text>
        <Text style={styles.lead}>Alex Raza · Iced Spanish Latte · Rs. 450</Text>
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  frame: {
    height: 220,
    borderRadius: radius.lg,
    backgroundColor: colors.espresso,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  line: { width: 180, height: 2, backgroundColor: colors.caramel },
  frameHint: { ...type.bodySm, color: colors.warmBeige, textAlign: 'center' },
  name: { ...type.titleSm, color: colors.light.onSurface },
});
