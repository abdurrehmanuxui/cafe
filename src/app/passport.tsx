import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { PageHeader, Surface } from '@/components/ui';
import { cafes } from '@/data/catalog';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

const book = [
  'brew-lab',
  'coffee-wagera',
  'second-cup',
  'gloria-jeans',
  'coffee-bean',
  'espresso-house',
];

export default function Passport() {
  const { session } = useAppStore();
  const stamped = new Set(session?.stampedCafeIds ?? []);
  const count = book.filter((id) => stamped.has(id)).length;

  return (
    <Screen>
      <PageHeader title="Coffee Passport" onBack={() => router.back()} />
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          {count} of {book.length} Cafés Stamped
        </Text>
        <Text style={styles.heroLead}>Collect a stamp on your first visit to each partner.</Text>
      </View>
      <Text style={styles.section}>Your Café Stamps</Text>
      {book.map((id) => {
        const cafe = cafes.find((c) => c.id === id);
        const on = stamped.has(id);
        return (
          <Surface key={id}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{cafe?.name ?? id}</Text>
                <Text style={styles.meta}>{cafe?.neighborhood}</Text>
              </View>
              <Text style={[styles.stamp, on && styles.stampOn]}>{on ? 'Stamped' : 'Visit'}</Text>
            </View>
          </Surface>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.espresso,
    borderRadius: 16,
    padding: 20,
    gap: 6,
  },
  heroTitle: { ...type.headlineMd, color: colors.white },
  heroLead: { ...type.bodySm, color: colors.warmBeige },
  section: { ...type.titleMd, color: colors.light.onSurface },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  name: { ...type.titleSm, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant },
  stamp: { ...type.labelSm, color: colors.light.onVariant },
  stampOn: { color: colors.caramel },
});
