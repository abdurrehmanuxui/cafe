import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, radius, type } from '@/theme/tokens';

const reasons = [
  'Traveling or away from city',
  'Too many unused credits',
  'Switching to a smaller plan',
];

export default function PauseCancel() {
  const { pausePlan, cancelPlan } = useAppStore();
  const [reason, setReason] = useState(reasons[0]);

  return (
    <Screen>
      <PageHeader title="Pause or Cancel" onBack={() => router.back()} />
      <Surface>
        <Text style={styles.title}>Need a short break?</Text>
        <Text style={styles.lead}>
          Pause for 1 month instead. Keep your reward points and passport stamps.
        </Text>
        <Button
          label="Pause for 1 Month"
          onPress={() => {
            pausePlan();
            replace('/(tabs)/membership');
          }}
        />
      </Surface>
      <Text style={styles.section}>Or tell us why you&apos;re cancelling</Text>
      {reasons.map((r) => {
        const on = reason === r;
        return (
          <Pressable key={r} onPress={() => setReason(r)}>
            <View style={[styles.reason, on && styles.reasonOn]}>
              <Text style={styles.reasonText}>{r}</Text>
            </View>
          </Pressable>
        );
      })}
      <Button
        label="Confirm Cancellation"
        variant="danger"
        onPress={() => {
          cancelPlan();
          replace('/plans');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...type.headlineMd, color: colors.light.onSurface },
  lead: { ...type.bodySm, color: colors.light.onVariant, marginBottom: 12 },
  section: { ...type.titleSm, color: colors.light.onSurface },
  reason: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    padding: 14,
  },
  reasonOn: { borderWidth: 2, borderColor: colors.light.primary },
  reasonText: { ...type.bodyMd, color: colors.light.onSurface },
});
