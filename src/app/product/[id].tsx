import { router } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, Chip, IconButton } from '@/components/ui';
import { cafeById, formatPkr, itemById } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, radius, spacing, type } from '@/theme/tokens';

export default function Product() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = itemById(String(id));
  const cafe = item ? cafeById(item.cafeId) : undefined;
  const { session } = useAppStore();
  const [size, setSize] = useState<'regular' | 'large'>('regular');
  const [milk, setMilk] = useState('Regular Milk');
  const [sweet, setSweet] = useState('Lightly Sweet');

  if (!item) {
    return (
      <Screen>
        <Text style={styles.title}>Drink not found</Text>
      </Screen>
    );
  }

  const left = Math.max(0, (session?.drinksLeft ?? 0) - 1);

  return (
    <Screen>
      <View>
        <Image source={{ uri: item.image }} style={styles.hero} />
        <View style={styles.back}>
          <IconButton name="arrow-back" accessibilityLabel="Back" onPress={() => router.back()} />
        </View>
      </View>
      <View style={styles.row}>
        <Text style={styles.title}>{item.name}</Text>
        <View style={styles.credit}>
          <Text style={styles.creditText}>1 Coffee Credit</Text>
        </View>
      </View>
      <Text style={styles.lead}>{item.blurb}</Text>
      <Text style={styles.meta}>
        Standard menu price: {formatPkr(item.retail)} · Included with Coffee Lover
      </Text>

      <Text style={styles.section}>Size</Text>
      <View style={styles.sizes}>
        <Pressable
          style={[styles.size, size === 'regular' && styles.sizeOn]}
          onPress={() => setSize('regular')}
        >
          <Text style={[styles.sizeLabel, size === 'regular' && styles.sizeLabelOn]}>Regular (12 oz)</Text>
          <Text style={[styles.sizeHint, size === 'regular' && styles.sizeLabelOn]}>Included</Text>
        </Pressable>
        <Pressable
          style={[styles.size, size === 'large' && styles.sizeOn]}
          onPress={() => setSize('large')}
        >
          <Text style={[styles.sizeLabel, size === 'large' && styles.sizeLabelOn]}>Large (16 oz)</Text>
          <Text style={[styles.sizeHint, size === 'large' && styles.sizeLabelOn]}>+Rs. 140</Text>
        </Pressable>
      </View>

      <Text style={styles.section}>Milk Choice</Text>
      <View style={styles.chips}>
        {['Regular Milk', 'Oat Milk (+Rs. 120)', 'Almond Milk (+Rs. 150)'].map((m) => (
          <Chip key={m} label={m} active={milk === m} onPress={() => setMilk(m)} />
        ))}
      </View>
      <Text style={styles.section}>Sweetness</Text>
      <View style={styles.chips}>
        {['No Extra Sugar', 'Lightly Sweet', 'Classic'].map((m) => (
          <Chip key={m} label={m} active={sweet === m} onPress={() => setSweet(m)} />
        ))}
      </View>

      <View style={styles.footer}>
        <View>
          <Text style={styles.meta}>Balance after order</Text>
          <Text style={styles.balance}>
            {Math.max(0, left)} of {session?.drinksTotal ?? 8} coffees left
          </Text>
        </View>
        <Button
          label={!session?.planId ? 'Choose a plan' : 'Redeem This Drink'}
          disabled={session?.paused}
          onPress={() => {
            if (!session?.planId) {
              go('/plans');
              return;
            }
            if (cafe) go(`/pass?item=${item.id}&cafe=${cafe.id}`);
          }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: 256, borderRadius: radius.lg, backgroundColor: colors.light.surfaceMid },
  back: { position: 'absolute', top: 12, left: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' },
  title: { ...type.headlineLg, color: colors.light.onSurface, flex: 1 },
  credit: { backgroundColor: colors.caramel, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 },
  creditText: { ...type.labelSm, color: colors.espresso },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  meta: { ...type.labelSm, color: colors.light.onVariant },
  section: { ...type.titleSm, color: colors.light.onSurface },
  sizes: { flexDirection: 'row', gap: 8 },
  size: {
    flex: 1,
    borderRadius: radius.DEFAULT,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    padding: 12,
  },
  sizeOn: { backgroundColor: colors.light.primary, borderColor: colors.light.primary },
  sizeLabel: { ...type.labelMd, color: colors.light.onSurface },
  sizeHint: { ...type.labelSm, color: colors.light.onVariant, marginTop: 4 },
  sizeLabelOn: { color: colors.white },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingTop: spacing.sm,
  },
  balance: { ...type.titleSm, color: colors.light.onSurface },
});
