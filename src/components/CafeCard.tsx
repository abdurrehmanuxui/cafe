import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Badge } from '@/components/ui';
import { type Cafe } from '@/data/catalog';
import { colors, radius, type } from '@/theme/tokens';

export function CafeCard({
  cafe,
  onPress,
  wide,
}: {
  cafe: Cafe;
  onPress?: () => void;
  wide?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        wide ? styles.wide : styles.narrow,
        pressed && { opacity: 0.92 },
      ]}
    >
      <Image source={{ uri: cafe.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.meta}>
        <View style={styles.row}>
          <Text style={styles.name} numberOfLines={1}>
            {cafe.name}
          </Text>
          <Badge label={cafe.open ? 'Open' : 'Closed'} tone="green" />
        </View>
        <Text style={styles.sub}>
          {cafe.km} km · {cafe.rating.toFixed(1)} ★ · {cafe.neighborhood}
        </Text>
        <View style={styles.row}>
          <Text style={styles.sub}>{cafe.specialties}</Text>
          <Badge label="Eligible" tone="amber" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.light.surfaceLow,
    borderRadius: radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
  wide: { width: '100%' },
  narrow: { width: 256 },
  image: {
    width: '100%',
    height: 128,
    backgroundColor: colors.light.surfaceMid,
  },
  meta: {
    padding: 14,
    gap: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    ...type.titleMd,
    color: colors.light.onSurface,
    flex: 1,
  },
  sub: {
    ...type.bodySm,
    color: colors.light.onVariant,
    flex: 1,
  },
});
