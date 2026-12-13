import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { HomeBar, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Chip } from '@/components/ui';
import { cafeById, formatPkr, menuForCafe } from '@/data/catalog';
import { go } from '@/lib/nav';
import { colors, fonts, radius, type } from '@/theme/tokens';

export default function CafeMenu() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const cafe = cafeById(String(id));
  const [cat, setCat] = useState<'all' | 'coffee' | 'snack'>('all');
  const items = cafe
    ? menuForCafe(cafe.id).filter((i) => cat === 'all' || i.kind === cat)
    : [];

  return (
    <Screen>
      <TopRow
        back
        right={<Text style={styles.nav}>{cafe?.name.split(' ')[0]} Menu</Text>}
      />
      <View style={styles.chips}>
        <Chip label="All Items" active={cat === 'all'} onPress={() => setCat('all')} />
        <Chip label="Hot & Iced Coffee" active={cat === 'coffee'} onPress={() => setCat('coffee')} />
        <Chip label="Bakery & Snacks" active={cat === 'snack'} onPress={() => setCat('snack')} />
      </View>
      <Text style={styles.section}>Eligible Coffees</Text>
      {items
        .filter((i) => i.kind === 'coffee' || cat === 'all')
        .filter((i) => cat !== 'snack')
        .map((item) => (
          <Row key={item.id} item={item} />
        ))}
      {cat !== 'coffee' ? (
        <>
          <Text style={styles.section}>Eligible Bakery & Snacks</Text>
          {items
            .filter((i) => i.kind === 'snack')
            .map((item) => (
              <Row key={item.id} item={item} />
            ))}
        </>
      ) : null}
      <HomeBar />
    </Screen>
  );
}

function Row({
  item,
}: {
  item: { id: string; name: string; image: string; blurb: string; retail: number; kind: string };
}) {
  return (
    <Pressable style={styles.row} onPress={() => go(`/product/${item.id}`)}>
      <Image source={{ uri: item.image }} style={styles.thumb} />
      <View style={{ flex: 1, gap: 2 }}>
        <View style={styles.between}>
          <Text style={styles.name}>{item.name}</Text>
          <View style={[styles.pill, item.kind === 'snack' && styles.snack]}>
            <Text style={[styles.pillText, item.kind === 'snack' && styles.snackText]}>
              {item.kind === 'snack' ? '1 Snack' : '1 Coffee'}
            </Text>
          </View>
        </View>
        <Text style={styles.meta}>{item.blurb}</Text>
        <Text style={styles.retail}>Retail {formatPkr(item.retail)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  nav: { ...type.titleMd, color: colors.light.onSurface },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  section: { ...type.titleSm, color: colors.light.onSurface },
  row: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
  },
  thumb: { width: 64, height: 64, borderRadius: radius.DEFAULT, backgroundColor: colors.light.surfaceMid },
  between: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  name: { ...type.titleSm, color: colors.light.onSurface, flex: 1 },
  meta: { ...type.bodySm, color: colors.light.onVariant },
  retail: { ...type.labelSm, fontFamily: fonts.mono, color: colors.light.onVariant },
  pill: { backgroundColor: colors.caramel, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2, height: 22 },
  pillText: { ...type.labelSm, color: colors.espresso },
  snack: { backgroundColor: colors.light.tertiaryContainer },
  snackText: { color: colors.light.onTertiaryContainer },
});
