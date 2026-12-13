import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, IconButton } from '@/components/ui';
import { cafeById, cityName, formatPkr, menuForCafe } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, radius, type } from '@/theme/tokens';

export default function CafeDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const cafe = cafeById(String(id));
  const { session, toggleSavedCafe } = useAppStore();
  const [tab, setTab] = useState<'menu' | 'about' | 'reviews'>('menu');
  const saved = Boolean(cafe && session?.savedCafeIds.includes(cafe.id));
  const items = cafe ? menuForCafe(cafe.id) : [];

  if (!cafe) {
    return (
      <Screen>
        <Text style={styles.title}>Café not found</Text>
        <Button label="Explore Cafés" onPress={() => go('/(tabs)/explore')} />
      </Screen>
    );
  }

  return (
    <Screen>
      <View>
        <Image source={{ uri: cafe.image }} style={styles.hero} />
        <View style={styles.heroBtns}>
          <IconButton name="arrow-back" accessibilityLabel="Back" onPress={() => go('/(tabs)/explore')} />
          <IconButton
            name={saved ? 'heart' : 'heart-outline'}
            accessibilityLabel="Save café"
            onPress={() => cafe && toggleSavedCafe(cafe.id)}
          />
        </View>
      </View>
      <View style={styles.row}>
        <Text style={styles.title}>{cafe.name}</Text>
        <View style={styles.open}>
          <Text style={styles.openText}>Open Now</Text>
        </View>
      </View>
      <Text style={styles.meta}>
        {cafe.rating} ★ ({cafe.reviews} reviews) · {cafe.km} km · {cafe.neighborhood},{' '}
        {cityName(cafe.city)}
      </Text>
      <Text style={styles.hours}>{cafe.hours}</Text>
      <View style={styles.amenities}>
        {cafe.amenities.map((a) => (
          <View key={a} style={styles.amenity}>
            <Text style={styles.amenityText}>{a}</Text>
          </View>
        ))}
      </View>
      <View style={styles.tabs}>
        {(['menu', 'about', 'reviews'] as const).map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={[styles.tab, tab === t && styles.tabOn]}>
            <Text style={[styles.tabText, tab === t && styles.tabTextOn]}>
              {t === 'menu' ? 'Menu' : t === 'about' ? 'About' : 'Reviews'}
            </Text>
          </Pressable>
        ))}
      </View>
      {tab === 'menu' ? (
        <View style={{ gap: 8 }}>
          <View style={styles.row}>
            <Text style={styles.section}>Eligible with Membership</Text>
            <Text style={styles.hours}>Included in pass</Text>
          </View>
          {items.map((item) => (
            <Pressable key={item.id} style={styles.item} onPress={() => go(`/product/${item.id}`)}>
              <Image source={{ uri: item.image }} style={styles.thumb} />
              <View style={{ flex: 1, gap: 2 }}>
                <View style={styles.row}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <View style={[styles.pill, item.kind === 'snack' && styles.snackPill]}>
                    <Text style={[styles.pillText, item.kind === 'snack' && styles.snackText]}>
                      {item.kind === 'snack' ? '1 Snack' : '1 Coffee'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.hours}>
                  {item.blurb} · Menu {formatPkr(item.retail)}
                </Text>
              </View>
            </Pressable>
          ))}
          <Text style={styles.link} onPress={() => go(`/cafe-menu/${cafe.id}`)}>
            View full menu
          </Text>
        </View>
      ) : (
        <Text style={styles.meta}>
          {cafe.name} in {cafe.neighborhood}. Partner café on the Crema pass.
        </Text>
      )}
      <View style={styles.footer}>
        <Button label="Directions" variant="secondary" icon="navigate-outline" />
        <Button
          label="Redeem at This Café"
          style={{ flex: 1 }}
          onPress={() => go(`/product/${items[0]?.id ?? 'spanish-latte'}`)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: 240, borderRadius: radius.lg, backgroundColor: colors.light.surfaceMid },
  heroBtns: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { ...type.headlineLg, color: colors.light.onSurface, flex: 1 },
  open: {
    backgroundColor: colors.light.tertiaryContainer,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  openText: { ...type.labelSm, color: colors.light.onTertiaryContainer },
  meta: { ...type.bodyMd, color: colors.light.onVariant },
  hours: { ...type.bodySm, color: colors.light.onVariant },
  amenities: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  amenity: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceMid,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  amenityText: { ...type.labelSm, color: colors.light.onSurface },
  tabs: { flexDirection: 'row', gap: 24, borderBottomWidth: 1, borderBottomColor: colors.light.outlineVariant },
  tab: { paddingVertical: 12 },
  tabOn: { borderBottomWidth: 2, borderBottomColor: colors.light.primary },
  tabText: { ...type.labelLg, color: colors.light.onVariant },
  tabTextOn: { color: colors.light.primary },
  section: { ...type.titleMd, color: colors.light.onSurface, flex: 1 },
  item: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
  },
  thumb: { width: 64, height: 64, borderRadius: radius.DEFAULT, backgroundColor: colors.light.surfaceMid },
  itemName: { ...type.titleSm, color: colors.light.onSurface, flex: 1 },
  pill: { backgroundColor: colors.caramel, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2 },
  pillText: { ...type.labelSm, color: colors.espresso },
  snackPill: { backgroundColor: colors.light.tertiaryContainer },
  snackText: { color: colors.light.onTertiaryContainer },
  link: { ...type.labelMd, color: colors.darkMocha, textDecorationLine: 'underline' },
  footer: { flexDirection: 'row', gap: 8 },
});
