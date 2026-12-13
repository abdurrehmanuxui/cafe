import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, Surface } from '@/components/ui';
import { cafeById, itemById } from '@/data/catalog';
import { go, replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function Redeeming() {
  const params = useLocalSearchParams<{
    item?: string;
    cafe?: string;
    drink?: string;
    kind?: string;
  }>();
  const { redeem } = useAppStore();
  const item = params.item ? itemById(String(params.item)) : undefined;
  const cafe = params.cafe
    ? cafeById(String(params.cafe))
    : item
      ? cafeById(item.cafeId)
      : cafeById('brew-lab');
  const drink = params.drink ?? item?.name ?? 'Iced Spanish Latte';
  const kind = (params.kind === 'snack' ? 'snack' : 'coffee') as 'coffee' | 'snack';
  const qs = `item=${item?.id ?? ''}&cafe=${cafe?.id ?? ''}&drink=${encodeURIComponent(drink)}&kind=${kind}`;
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    const t = setTimeout(() => {
      ran.current = true;
      if (cafe) redeem(cafe.id, cafe.name, drink, kind);
      replace(`/redeemed?${qs}`);
    }, 1600);
    return () => clearTimeout(t);
  }, [cafe, drink, kind, qs, redeem]);

  return (
    <Screen>
      <ActivityIndicator size="large" color={colors.sage} />
      <Text style={styles.title}>Barista is confirming</Text>
      <Text style={styles.lead}>
        {cafe?.name ?? 'The café'} scanned your pass. Hang tight while the credit
        is applied.
      </Text>
      <Surface>
        <View style={styles.row}>
          {item ? (
            <Image source={{ uri: item.image }} style={styles.thumb} />
          ) : null}
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{drink}</Text>
            <Text style={styles.meta}>1 credit</Text>
          </View>
        </View>
      </Surface>
      <Button label="Cancel request" variant="secondary" onPress={() => go(`/pass?${qs}`)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface, textAlign: 'center' },
  lead: { ...type.bodyMd, color: colors.light.onVariant, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumb: { width: 48, height: 48, borderRadius: 8 },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant },
});
