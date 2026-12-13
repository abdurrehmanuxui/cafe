import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, IconButton } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, radius, type } from '@/theme/tokens';

export default function PartnerScan() {
  return (
    <Screen tone="dark">
      <View style={styles.top}>
        <View>
          <Text style={styles.cafe}>Brew Lab · Kohinoor</Text>
          <Text style={styles.meta}>Barista Counter POS</Text>
        </View>
        <IconButton name="flash" accessibilityLabel="Flash" tone="dark" />
      </View>
      <Text style={styles.title}>Scan Member Pass</Text>
      <Text style={styles.lead}>Align the customer&apos;s Crema QR inside the frame</Text>
      <View style={styles.frame}>
        <View style={[styles.corner, styles.tl]} />
        <View style={[styles.corner, styles.tr]} />
        <View style={[styles.corner, styles.bl]} />
        <View style={[styles.corner, styles.br]} />
        <View style={styles.line} />
      </View>
      <View style={styles.last}>
        <Text style={styles.lastTitle}>Sara Khan · Spanish Latte</Text>
        <Text style={styles.meta}>CRM-4108 · Verified 2m ago</Text>
      </View>
      <Button label="Simulate member scan" onPress={() => go('/partner-ok')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cafe: { ...type.titleSm, color: colors.white },
  meta: { ...type.labelSm, color: colors.warmBeige },
  title: { ...type.headlineMd, color: colors.white, textAlign: 'center' },
  lead: { ...type.bodySm, color: colors.warmBeige, textAlign: 'center' },
  frame: {
    width: 256,
    height: 256,
    alignSelf: 'center',
    borderRadius: radius.lg,
    backgroundColor: colors.darkMocha,
    borderWidth: 1,
    borderColor: colors.coffee,
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: { width: 192, height: 2, backgroundColor: colors.caramel },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: colors.caramel,
  },
  tl: { top: 16, left: 16, borderTopWidth: 4, borderLeftWidth: 4 },
  tr: { top: 16, right: 16, borderTopWidth: 4, borderRightWidth: 4 },
  bl: { bottom: 16, left: 16, borderBottomWidth: 4, borderLeftWidth: 4 },
  br: { bottom: 16, right: 16, borderBottomWidth: 4, borderRightWidth: 4 },
  last: {
    backgroundColor: colors.darkMocha,
    borderRadius: radius.lg,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.coffee,
  },
  lastTitle: { ...type.titleSm, color: colors.white },
});
