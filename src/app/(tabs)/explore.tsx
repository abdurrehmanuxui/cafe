import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { CafeCard } from '@/components/CafeCard';
import { Screen } from '@/components/Screen';
import { Chip, IconButton } from '@/components/ui';
import { cafes, cityName } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, radius, type } from '@/theme/tokens';

const filters = ['All Cafés', 'Specialty Coffee', 'Coffee & Snacks', 'Work From Café'] as const;

export default function Explore() {
  const { session } = useAppStore();
  const [mode, setMode] = useState<'list' | 'map'>('list');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<(typeof filters)[number]>('All Cafés');
  const city = session ? cityName(session.city) : 'Faisalabad';

  const list = cafes.filter((c) => {
    const q = query.toLowerCase();
    const matchQ =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.neighborhood.toLowerCase().includes(q) ||
      c.specialties.toLowerCase().includes(q);
    const matchF =
      filter === 'All Cafés' ||
      (filter === 'Specialty Coffee' && c.category === 'specialty') ||
      (filter === 'Coffee & Snacks' && c.category === 'snacks') ||
      (filter === 'Work From Café' && c.category === 'work');
    return matchQ && matchF;
  });

  return (
    <Screen>
      <View style={styles.head}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Explore Cafés</Text>
          <View style={styles.loc}>
            <Ionicons name="location" size={15} color={colors.darkMocha} />
            <Text style={styles.locText}>{city}, Pakistan</Text>
            <Ionicons name="chevron-down" size={16} color={colors.light.onVariant} />
          </View>
        </View>
        <View style={styles.toggle}>
          <Pressable
            style={[styles.toggleBtn, mode === 'list' && styles.toggleOn]}
            onPress={() => setMode('list')}
          >
            <Ionicons name="list" size={15} color={mode === 'list' ? colors.white : colors.light.onVariant} />
            <Text style={[styles.toggleText, mode === 'list' && { color: colors.white }]}>List</Text>
          </Pressable>
          <Pressable
            style={[styles.toggleBtn, mode === 'map' && styles.toggleOn]}
            onPress={() => setMode('map')}
          >
            <Ionicons name="map-outline" size={15} color={mode === 'map' ? colors.white : colors.light.onVariant} />
            <Text style={[styles.toggleText, mode === 'map' && { color: colors.white }]}>Map</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.search}>
          <Ionicons name="search" size={20} color={colors.light.onVariant} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cafés, drinks, or areas..."
            placeholderTextColor={colors.light.outline}
            style={styles.input}
            onSubmitEditing={() => go('/search')}
          />
        </View>
        <IconButton
          name="options-outline"
          accessibilityLabel="Filter cafés"
          onPress={() => go('/search')}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {filters.map((f) => (
          <Chip key={f} label={f} active={filter === f} onPress={() => setFilter(f)} />
        ))}
        <Chip label="Work desks" onPress={() => go('/work-cafes')} />
        <Chip label="Events" onPress={() => go('/events')} />
        <Chip label="Drink quiz" onPress={() => go('/quiz')} />
      </ScrollView>

      {mode === 'map' ? (
        <View style={styles.map}>
          <Text style={styles.mapHint}>Kohinoor City, {city}</Text>
          <View style={styles.pin}>
            <Ionicons name="cafe" size={16} color={colors.caramel} />
            <Text style={styles.pinText}>Brew Lab · 0.6 km</Text>
          </View>
          <Pressable style={styles.listFab} onPress={() => setMode('list')}>
            <Ionicons name="list" size={16} color={colors.white} />
            <Text style={styles.listFabText}>List</Text>
          </Pressable>
        </View>
      ) : (
        list.map((cafe) => (
          <CafeCard key={cafe.id} cafe={cafe} wide onPress={() => go(`/cafe/${cafe.id}`)} />
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  title: { ...type.headlineLg, color: colors.light.onSurface },
  loc: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  locText: { ...type.labelMd, color: colors.light.onVariant },
  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.light.surfaceMid,
    borderRadius: 999,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    alignSelf: 'flex-start',
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  toggleOn: { backgroundColor: colors.light.primary },
  toggleText: { ...type.labelSm, color: colors.light.onVariant },
  searchRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    borderRadius: radius.DEFAULT,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    paddingHorizontal: 12,
  },
  input: { flex: 1, ...type.bodyMd, color: colors.light.onSurface },
  map: {
    height: 360,
    borderRadius: radius.xl,
    backgroundColor: '#F1F3F5',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  mapHint: { ...type.bodyMd, color: colors.light.onSurface },
  pin: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.espresso,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: colors.caramel,
  },
  pinText: { ...type.labelMd, color: colors.white },
  listFab: {
    flexDirection: 'row',
    gap: 6,
    backgroundColor: colors.light.primary,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  listFabText: { ...type.labelSm, color: colors.white },
});
