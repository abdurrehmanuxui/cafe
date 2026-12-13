import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, Surface } from '@/components/ui';
import { images } from '@/data/stitch';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, radius, type } from '@/theme/tokens';

const catalog = [
  {
    name: 'Free Butter Croissant',
    pts: 400,
    hint: 'Redeemable at Brew Lab & Second Cup',
    image: images.croissant,
  },
  {
    name: 'Free Classic Cappuccino',
    pts: 600,
    hint: 'Ready to claim · Valid at all cafés',
    image: images.cappuccino,
  },
];

export default function Rewards() {
  const { session, spendPoints } = useAppStore();
  const points = session?.points ?? 0;
  const stamps = session?.stampedCafeIds.length ?? 0;
  const toPlatinum = Math.max(0, 800 - points);

  return (
    <Screen>
      <Text style={styles.display}>Every cup brings you closer.</Text>
      <Text style={styles.lead}>
        Earn points on every café visit and unlock member perks.
      </Text>

      <View style={styles.tier}>
        <View style={styles.tierRow}>
          <View>
            <Text style={styles.tierKicker}>Gold Bean Tier</Text>
            <Text style={styles.tierPts}>{points} Points</Text>
          </View>
        </View>
        <View style={styles.bar}>
          <View style={[styles.fill, { width: `${Math.min(100, (points / 800) * 100)}%` }]} />
        </View>
        <Text style={styles.tierHint}>
          {toPlatinum} points to Platinum Roast (Free Birthday Drink + Priority Drops)
        </Text>
      </View>

      <Pressable onPress={() => go('/passport')} style={styles.pass}>
        <View>
          <Text style={styles.name}>Digital Coffee Passport</Text>
          <Text style={styles.meta}>{stamps} of 6 café stamps collected</Text>
        </View>
        <Text style={styles.chev}>›</Text>
      </Pressable>

      <Text style={styles.section}>Available Rewards</Text>
      {catalog.map((r) => (
        <Surface key={r.name}>
          <View style={styles.row}>
            <Image source={{ uri: r.image }} style={styles.thumb} />
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.name}>{r.name}</Text>
              <Text style={styles.meta}>{r.hint}</Text>
              <Button
                label={`${r.pts} pts`}
                variant="secondary"
                onPress={() => spendPoints(r.pts)}
              />
            </View>
          </View>
        </Surface>
      ))}

      <Button label="Streaks & badges" variant="ghost" onPress={() => go('/streaks')} />
      <Button label="Invite friends" variant="ghost" onPress={() => go('/referral')} />
      <Button label="Seasonal offers" variant="ghost" onPress={() => go('/offers')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  display: { ...type.displayLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  tier: {
    backgroundColor: colors.espresso,
    borderRadius: radius.lg,
    padding: 20,
    gap: 12,
  },
  tierRow: { flexDirection: 'row', justifyContent: 'space-between' },
  tierKicker: { ...type.labelSm, color: colors.warmBeige },
  tierPts: { ...type.titleLg, color: colors.white },
  bar: {
    height: 8,
    borderRadius: 99,
    backgroundColor: colors.darkMocha,
    overflow: 'hidden',
  },
  fill: { height: 8, backgroundColor: colors.caramel, borderRadius: 99 },
  tierHint: { ...type.bodySm, color: colors.warmBeige },
  pass: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    borderRadius: radius.lg,
    padding: 16,
  },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant },
  chev: { fontSize: 28, color: colors.light.onVariant },
  section: { ...type.titleLg, color: colors.light.onSurface },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  thumb: { width: 64, height: 64, borderRadius: 8 },
});
