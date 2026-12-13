import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { replace } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function PartnerOk() {
  return (
    <Screen tone="dark">
      <View style={styles.icon}>
        <Text style={styles.check}>✓</Text>
      </View>
      <Text style={styles.title}>Redemption Approved</Text>
      <Text style={styles.lead}>1 coffee credit deducted from the member pass.</Text>
      <View style={styles.card}>
        <Text style={styles.name}>Iced Spanish Latte</Text>
        <Text style={styles.meta}>Alex Mercer · CRM-8492-PK</Text>
      </View>
      <Button label="Scan Next Member" onPress={() => replace('/partner-scan')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.light.tertiaryContainer,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: { fontSize: 36, color: colors.light.onTertiaryContainer },
  title: { ...type.headlineLg, color: colors.white, textAlign: 'center' },
  lead: { ...type.bodyMd, color: colors.warmBeige, textAlign: 'center' },
  card: {
    backgroundColor: colors.darkMocha,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.coffee,
  },
  name: { ...type.titleSm, color: colors.white },
  meta: { ...type.bodySm, color: colors.warmBeige, marginTop: 4 },
});
