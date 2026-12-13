import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, Chip, PageHeader, Surface } from '@/components/ui';
import { cafeById } from '@/data/catalog';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

const tags = ['Speed', 'Taste', 'Atmosphere', 'Wi-Fi', 'Barista'];

export default function RateVisit() {
  const { cafe: cafeId } = useLocalSearchParams<{ cafe?: string }>();
  const cafe = cafeById(String(cafeId ?? 'brew-lab'));
  const { addPoints } = useAppStore();
  const [stars, setStars] = useState(5);
  const [picked, setPicked] = useState<string[]>(['Taste']);

  return (
    <Screen>
      <PageHeader title="Rate Your Visit" onBack={() => router.back()} />
      <Surface>
        <Text style={styles.cafe}>{cafe?.name ?? 'Partner café'}</Text>
        <Text style={styles.meta}>{cafe?.neighborhood}</Text>
      </Surface>
      <Text style={styles.q}>How was your coffee?</Text>
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Pressable key={n} onPress={() => setStars(n)}>
            <Text style={[styles.star, n <= stars && styles.starOn]}>★</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.section}>What stood out?</Text>
      <View style={styles.chips}>
        {tags.map((t) => (
          <Chip
            key={t}
            label={t}
            active={picked.includes(t)}
            onPress={() =>
              setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))
            }
          />
        ))}
      </View>
      <Button
        label="Submit Review (+10 pts)"
        onPress={() => {
          addPoints(10);
          router.back();
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  cafe: { ...type.titleMd, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant, marginTop: 4 },
  q: { ...type.headlineMd, color: colors.light.onSurface },
  stars: { flexDirection: 'row', gap: 8 },
  star: { fontSize: 32, color: colors.light.surfaceHigh },
  starOn: { color: colors.caramel },
  section: { ...type.titleSm, color: colors.light.onSurface },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
