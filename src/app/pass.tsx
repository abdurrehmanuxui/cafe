import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { cafeById, itemById } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, fonts, radius, type } from '@/theme/tokens';

function QrMark({ seed }: { seed: string }) {
  const cells = 13;
  const bits: boolean[] = [];
  let h = 0;
  for (let i = 0; i < seed.length; i += 1) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  for (let i = 0; i < cells * cells; i += 1) {
    h = (h * 1664525 + 1013904223) >>> 0;
    const x = i % cells;
    const y = Math.floor(i / cells);
    const finder =
      (x < 3 && y < 3) ||
      (x > cells - 4 && y < 3) ||
      (x < 3 && y > cells - 4);
    bits.push(finder || h % 3 !== 0);
  }
  return (
    <View style={qr.wrap}>
      {bits.map((on, i) => (
        <View
          key={i}
          style={{
            width: `${100 / cells}%`,
            aspectRatio: 1,
            backgroundColor: on ? colors.espresso : colors.white,
          }}
        />
      ))}
    </View>
  );
}

const qr = StyleSheet.create({
  wrap: {
    width: 196,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'center',
    padding: 10,
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
});

function formatClock(seconds: number) {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function RedemptionPass() {
  const { item: itemId, cafe: cafeId } = useLocalSearchParams<{
    item?: string;
    cafe?: string;
  }>();
  const { session } = useAppStore();
  const item = itemId ? itemById(String(itemId)) : undefined;
  const cafe = cafeId
    ? cafeById(String(cafeId))
    : item
      ? cafeById(item.cafeId)
      : cafeById('brew-lab');
  const drink = item?.name ?? 'Iced Spanish Latte';
  const kind = item?.kind ?? 'coffee';
  const [left, setLeft] = useState(5 * 60);

  useEffect(() => {
    const t = setInterval(() => {
      setLeft((n) => {
        if (n <= 1) {
          clearInterval(t);
          return 0;
        }
        return n - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (left === 0) {
      go(
        `/redeem-failed?item=${item?.id ?? ''}&cafe=${cafe?.id ?? ''}&drink=${encodeURIComponent(drink)}`,
      );
    }
  }, [left, item?.id, cafe?.id, drink]);

  const qs = `item=${item?.id ?? ''}&cafe=${cafe?.id ?? ''}&drink=${encodeURIComponent(drink)}&kind=${kind}`;

  return (
    <Screen tone="dark">
      <PageHeader title="Redemption Pass" onBack={() => router.back()} tone="dark" />
      <Surface>
        <View style={{ gap: 12, alignItems: 'center' }}>
          <View style={styles.pill}>
            <Text style={styles.pillText}>Dynamic Single-Use Pass</Text>
          </View>
          <Text style={styles.drink}>{drink}</Text>
          <Text style={styles.cafe}>
            {cafe?.name ?? 'Partner café'} · {cafe?.neighborhood ?? ''}
          </Text>
          <QrMark seed={`${session?.membershipId}-${drink}-${left > 240 ? 'a' : 'b'}`} />
          <View style={styles.timer}>
            <Text style={styles.meta}>Expires automatically in</Text>
            <Text style={styles.clock}>{formatClock(left)}</Text>
          </View>
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.meta}>Member</Text>
              <Text style={styles.value}>{session?.name}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.meta}>Membership ID</Text>
              <Text style={styles.mono}>{session?.membershipId}</Text>
            </View>
          </View>
        </View>
      </Surface>
      <Text style={styles.hint}>
        Show this pass to the barista. 1 {kind === 'snack' ? 'snack' : 'coffee'} credit
        is deducted on scan. Demo only — tap below.
      </Text>
      <Button label="Barista scanned pass" onPress={() => go(`/redeeming?${qs}`)} />
      <Button
        label="Show expired pass"
        variant="ghost"
        onPress={() => go(`/redeem-failed?${qs}`)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  pill: {
    backgroundColor: colors.light.tertiaryContainer,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  pillText: { ...type.labelSm, color: colors.light.onTertiaryContainer },
  drink: { ...type.headlineMd, color: colors.light.onSurface, textAlign: 'center' },
  cafe: { ...type.bodyMd, color: colors.light.onVariant, textAlign: 'center' },
  timer: {
    width: '100%',
    backgroundColor: colors.light.surfaceMid,
    borderRadius: radius.DEFAULT,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clock: { ...type.monoMd, fontFamily: fonts.mono, color: colors.light.onSurface },
  metaRow: { width: '100%', flexDirection: 'row', justifyContent: 'space-between' },
  meta: { ...type.labelSm, color: colors.light.onVariant },
  value: { ...type.titleSm, color: colors.light.onSurface },
  mono: { ...type.monoMd, fontFamily: fonts.mono, color: colors.light.onSurface },
  hint: { ...type.bodySm, color: colors.warmBeige, textAlign: 'center' },
});
