import { useLocalSearchParams } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, Surface } from '@/components/ui';
import { cafeById, itemById } from '@/data/catalog';
import { replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function Redeemed() {
  const params = useLocalSearchParams<{
    item?: string;
    cafe?: string;
    drink?: string;
    kind?: string;
  }>();
  const { session } = useAppStore();
  const item = params.item ? itemById(String(params.item)) : undefined;
  const cafe = params.cafe
    ? cafeById(String(params.cafe))
    : item
      ? cafeById(item.cafeId)
      : cafeById('brew-lab');
  const drink = params.drink ?? item?.name ?? 'Iced Spanish Latte';
  const kind = params.kind === 'snack' ? 'snack' : 'coffee';

  return (
    <Screen>
      <View style={styles.icon}>
        <Text style={styles.check}>✓</Text>
      </View>
      <Text style={styles.title}>Your coffee is on us!</Text>
      <Text style={styles.lead}>
        The barista at {cafe?.name ?? 'the café'} is preparing your order.
      </Text>
      <Surface>
        <View style={{ gap: 12 }}>
          <View style={styles.row}>
            {item ? <Image source={{ uri: item.image }} style={styles.thumb} /> : null}
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{drink}</Text>
              <Text style={styles.meta}>{cafe?.name}</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View>
              <Text style={styles.meta}>Credits deducted</Text>
              <Text style={styles.name}>
                1 {kind === 'snack' ? 'Snack' : 'Coffee'} Credit
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.meta}>Remaining</Text>
              <Text style={styles.name}>
                {kind === 'snack'
                  ? `${session?.snacksLeft ?? 0} / ${session?.snacksTotal ?? 0}`
                  : `${session?.drinksLeft ?? 0} / ${session?.drinksTotal ?? 0}`}
              </Text>
            </View>
          </View>
          <View style={styles.pts}>
            <Text style={styles.meta}>Points earned</Text>
            <Text style={styles.ptsBadge}>+25 pts</Text>
          </View>
        </View>
      </Surface>
      <Button
        label="Rate Your Visit"
        onPress={() => replace(`/rate?cafe=${params.cafe ?? cafe?.id ?? 'brew-lab'}`)}
      />
      <Button label="Back to Home" variant="secondary" onPress={() => replace('/(tabs)')} />
      <Button
        label="View Redemption History"
        variant="secondary"
        onPress={() => replace('/history')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.light.tertiaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  check: { fontSize: 36, color: colors.light.onTertiaryContainer },
  title: { ...type.displayLg, color: colors.light.onSurface, textAlign: 'center' },
  lead: { ...type.bodyMd, color: colors.light.onVariant, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, justifyContent: 'space-between' },
  thumb: { width: 56, height: 56, borderRadius: 8 },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.labelSm, color: colors.light.onVariant },
  pts: {
    backgroundColor: colors.light.surfaceMid,
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ptsBadge: {
    ...type.labelMd,
    color: colors.light.onTertiaryContainer,
    backgroundColor: colors.light.tertiaryContainer,
    overflow: 'hidden',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
});
