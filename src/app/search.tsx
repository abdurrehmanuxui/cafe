import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { HomeBar, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Chip } from '@/components/ui';
import { cafes, menu } from '@/data/catalog';
import { go } from '@/lib/nav';
import { colors, radius, type } from '@/theme/tokens';

export default function Search() {
  const [q, setQ] = useState('Spanish Latte');
  const [tab, setTab] = useState<'all' | 'drinks' | 'cafes'>('all');
  const drinks = menu.filter((m) => m.name.toLowerCase().includes(q.toLowerCase()) || q.length < 2);
  const cafeHits = cafes.filter(
    (c) =>
      c.name.toLowerCase().includes(q.toLowerCase()) ||
      c.specialties.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <Screen>
      <View style={styles.head}>
        <TopRow back />
        <View style={styles.search}>
          <TextInput
            value={q}
            onChangeText={setQ}
            autoFocus
            style={styles.input}
            placeholder="Search cafés or drinks"
            placeholderTextColor={colors.light.outline}
          />
        </View>
      </View>
      <View style={styles.chips}>
        <Chip label={`All (${drinks.length + cafeHits.length})`} active={tab === 'all'} onPress={() => setTab('all')} />
        <Chip label={`Drinks (${drinks.length})`} active={tab === 'drinks'} onPress={() => setTab('drinks')} />
        <Chip label={`Cafés (${cafeHits.length})`} active={tab === 'cafes'} onPress={() => setTab('cafes')} />
      </View>
      {tab !== 'cafes' ? (
        <View style={{ gap: 8 }}>
          <Text style={styles.section}>Matching Drinks</Text>
          {drinks.map((item) => (
            <Pressable key={item.id} style={styles.row} onPress={() => go(`/product/${item.id}`)}>
              <Image source={{ uri: item.image }} style={styles.thumb} />
              <View style={{ flex: 1, gap: 2 }}>
                <View style={styles.between}>
                  <Text style={styles.name}>{item.name}</Text>
                  <View style={styles.pill}>
                    <Text style={styles.pillText}>1 Credit</Text>
                  </View>
                </View>
                <Text style={styles.meta}>
                  {cafes.find((c) => c.id === item.cafeId)?.name} ·{' '}
                  {cafes.find((c) => c.id === item.cafeId)?.km} km
                </Text>
                <Text style={styles.ok}>Included in Coffee Lover</Text>
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}
      {tab !== 'drinks' ? (
        <View style={{ gap: 8 }}>
          <Text style={styles.section}>Cafés Serving This</Text>
          {cafeHits.map((cafe) => (
            <Pressable key={cafe.id} style={styles.row} onPress={() => go(`/cafe/${cafe.id}`)}>
              <Image source={{ uri: cafe.image }} style={styles.thumb} />
              <View style={{ flex: 1 }}>
                <View style={styles.between}>
                  <Text style={styles.name}>{cafe.name}</Text>
                  <View style={styles.open}>
                    <Text style={styles.openText}>Open</Text>
                  </View>
                </View>
                <Text style={styles.meta}>
                  {cafe.km} km · {cafe.rating} ★ · {cafe.neighborhood}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { gap: 8 },
  search: {
    borderRadius: radius.DEFAULT,
    borderWidth: 1,
    borderColor: colors.light.primary,
    backgroundColor: colors.light.surfaceLow,
    paddingHorizontal: 12,
    height: 44,
    justifyContent: 'center',
  },
  input: { ...type.bodyMd, color: colors.light.onSurface },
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
    alignItems: 'center',
  },
  thumb: { width: 64, height: 64, borderRadius: radius.DEFAULT, backgroundColor: colors.light.surfaceMid },
  between: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, alignItems: 'center' },
  name: { ...type.titleSm, color: colors.light.onSurface, flex: 1 },
  meta: { ...type.bodySm, color: colors.light.onVariant },
  ok: { ...type.labelSm, color: colors.success },
  pill: { backgroundColor: colors.caramel, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2 },
  pillText: { ...type.labelSm, color: colors.espresso },
  open: {
    backgroundColor: colors.light.tertiaryContainer,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  openText: { ...type.labelSm, color: colors.light.onTertiaryContainer },
});
