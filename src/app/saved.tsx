import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { PageHeader, Surface } from '@/components/ui';
import { cafeById } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function SavedCafes() {
  const { session, toggleSavedCafe } = useAppStore();
  const ids = session?.savedCafeIds ?? [];

  return (
    <Screen>
      <PageHeader title="Saved Cafés" onBack={() => router.back()} />
      {ids.length === 0 ? (
        <Text style={styles.lead}>Save a café from Explore to find it here.</Text>
      ) : (
        ids.map((id) => {
          const cafe = cafeById(id);
          if (!cafe) return null;
          return (
            <Surface key={id}>
              <Pressable onPress={() => go(`/cafe/${cafe.id}`)}>
                <View style={styles.row}>
                  <Image source={{ uri: cafe.image }} style={styles.thumb} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.name}>{cafe.name}</Text>
                    <Text style={styles.meta}>
                      {cafe.neighborhood} · {cafe.rating}
                    </Text>
                  </View>
                  <Pressable onPress={() => toggleSavedCafe(id)}>
                    <Text style={styles.remove}>Remove</Text>
                  </Pressable>
                </View>
              </Pressable>
            </Surface>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumb: { width: 56, height: 56, borderRadius: 8 },
  name: { ...type.titleMd, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant, marginTop: 4 },
  remove: { ...type.labelSm, color: colors.error },
});
