import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function Recap() {
  const { session } = useAppStore();
  const cups = session?.redemptions.filter((r) => r.kind === 'coffee').length || 5;
  const saved = 3850;
  const fav = session?.redemptions[0]?.drink ?? 'Iced Spanish Latte';

  return (
    <Screen tone="dark">
      <Text style={styles.kicker}>Crema Club</Text>
      <Text style={styles.display}>Your November coffee recap</Text>
      <View style={styles.stats}>
        <View>
          <Text style={styles.num}>{cups}</Text>
          <Text style={styles.meta}>cups this month</Text>
        </View>
        <View>
          <Text style={styles.gold}>Rs. {saved.toLocaleString('en-PK')}</Text>
          <Text style={styles.meta}>saved vs menu</Text>
        </View>
      </View>
      <Text style={styles.favLabel}>Most ordered</Text>
      <Text style={styles.fav}>{fav}</Text>
      <Button label="Share to Instagram Story" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { ...type.headlineMd, color: colors.white, marginTop: 12 },
  display: { ...type.displayLg, color: colors.white },
  stats: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  num: { ...type.headlineLg, color: colors.white },
  gold: { ...type.headlineLg, color: colors.caramel },
  meta: { ...type.bodySm, color: colors.warmBeige, marginTop: 4 },
  favLabel: { ...type.labelSm, color: colors.warmBeige },
  fav: { ...type.titleSm, color: colors.white },
});
