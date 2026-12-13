import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { PageHeader, Surface } from '@/components/ui';
import { cafes } from '@/data/catalog';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function WorkCafes() {
  const list = cafes.filter((c) => c.category === 'work' || c.amenities.includes('Fast Wi-Fi'));

  return (
    <Screen>
      <PageHeader title="Work From Café" onBack={() => router.back()} />
      <Text style={styles.title}>Laptop-friendly cafés</Text>
      <Text style={styles.lead}>Wi-Fi, outlets, and a quiet table — still one membership credit.</Text>
      {list.map((cafe) => (
        <Pressable key={cafe.id} onPress={() => go(`/cafe/${cafe.id}`)}>
          <Surface>
            <View style={styles.row}>
              <Image source={{ uri: cafe.image }} style={styles.thumb} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{cafe.name}</Text>
                <Text style={styles.meta}>
                  {cafe.amenities.slice(0, 2).join(' · ')}
                </Text>
              </View>
            </View>
          </Surface>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  thumb: { width: 64, height: 64, borderRadius: 8 },
  name: { ...type.titleMd, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant, marginTop: 4 },
});
