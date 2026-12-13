import { router } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Badge, PageHeader, Surface } from '@/components/ui';
import { itemByName } from '@/data/catalog';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

function formatWhen(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString('en-PK', {
    day: '2-digit',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function History() {
  const { session } = useAppStore();
  const rows = session?.redemptions ?? [];

  return (
    <Screen>
      <PageHeader title="Redemption History" onBack={() => router.back()} />
      {rows.length === 0 ? (
        <Text style={styles.lead}>No redemptions yet. Scan a pass at a partner café.</Text>
      ) : (
        rows.map((r) => {
          const item = itemByName(r.drink);
          return (
            <Surface key={r.id}>
              <View style={styles.row}>
                {item ? <Image source={{ uri: item.image }} style={styles.thumb} /> : null}
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{r.drink}</Text>
                  <Text style={styles.meta}>
                    {r.cafeName} · {formatWhen(r.at)}
                  </Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 4 }}>
                  <Text style={styles.meta}>
                    -1 {r.kind === 'snack' ? 'Snack' : 'Coffee'}
                  </Text>
                  <Badge label="Verified" tone="green" />
                </View>
              </View>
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
  thumb: { width: 48, height: 48, borderRadius: 8 },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant },
});
