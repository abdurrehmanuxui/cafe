import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Badge, Button, PageHeader, Surface } from '@/components/ui';
import { formatPkr, plans } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, spacing, type } from '@/theme/tokens';

export default function Plans() {
  const { session } = useAppStore();

  return (
    <Screen>
      <PageHeader title="Membership Plans" onBack={() => router.back()} />
      <Text style={styles.lead}>
        Pick a monthly Crema pass. Same credits on iOS, Android, and web. Demo
        checkout — no real PKR is charged.
      </Text>
      {plans.map((plan) => {
        const selected = session?.planId === plan.id;
        return (
          <Surface key={plan.id}>
            <View style={{ gap: spacing.sm }}>
              <View style={styles.head}>
                <Text style={styles.name}>{plan.name}</Text>
                {plan.featured ? <Badge label="Most Popular" tone="amber" /> : null}
                {selected ? <Badge label="Active" tone="green" /> : null}
              </View>
              <Text style={styles.price}>{formatPkr(plan.price)}/mo</Text>
              <Text style={styles.blurb}>{plan.blurb}</Text>
              {plan.perks.map((perk) => (
                <Text key={perk} style={styles.perk}>
                  · {perk}
                </Text>
              ))}
              <Button
                label={selected ? 'Current plan' : `Choose ${plan.name}`}
                variant={selected ? 'secondary' : 'primary'}
                disabled={selected}
                onPress={() => go(`/pay?plan=${plan.id}`)}
              />
            </View>
          </Surface>
        );
      })}
      <Pressable onPress={() => go('/compare')} accessibilityRole="button">
        <Text style={styles.link}>Compare all plans</Text>
      </Pressable>
      <Button
        label="Build your own"
        variant="secondary"
        onPress={() => go('/build-plan')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: {
    ...type.bodyMd,
    color: colors.light.onVariant,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  name: {
    ...type.titleLg,
    color: colors.light.onSurface,
  },
  price: {
    ...type.headlineMd,
    color: colors.light.onSurface,
  },
  blurb: {
    ...type.bodySm,
    color: colors.light.onVariant,
  },
  perk: {
    ...type.bodyMd,
    color: colors.light.onSurface,
  },
  link: {
    ...type.labelLg,
    color: colors.caramel,
    textAlign: 'center',
  },
});
