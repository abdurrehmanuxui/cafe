import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Badge, Button, Surface } from '@/components/ui';
import { formatPkr, plans } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, fonts, spacing, type } from '@/theme/tokens';

export default function Membership() {
  const { session } = useAppStore();
  const plan = plans.find((p) => p.id === session?.planId);

  if (!plan || !session) {
    return (
      <Screen>
        <Text style={styles.title}>Membership</Text>
        <Text style={styles.lead}>
          Choose a monthly pass to unlock QR redemption at partner cafés.
        </Text>
        <Button label="See membership plans" onPress={() => go('/plans')} />
        <Button label="Compare plans" variant="secondary" onPress={() => go('/compare')} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text style={styles.kicker}>Active membership</Text>
      <Text style={styles.title}>{plan.name}</Text>
      {session.paused ? <Badge label="Paused this month" tone="neutral" /> : null}

      <Surface>
        <View style={{ gap: spacing.md }}>
          <View style={styles.row}>
            <View>
              <Text style={styles.meta}>Coffee credits</Text>
              <Text style={styles.stat}>
                {session.drinksLeft} / {session.drinksTotal}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.meta}>Snack credits</Text>
              <Text style={styles.stat}>
                {session.snacksLeft} / {session.snacksTotal}
              </Text>
            </View>
          </View>
          <Text style={styles.copy}>
            {formatPkr(plan.price)}/month · Member {session.membershipId}
          </Text>
        </View>
      </Surface>

      <Button
        label="Open redemption pass"
        disabled={session.paused || session.drinksLeft < 1}
        onPress={() => go('/pass')}
      />
      <Button label="Manage membership" variant="secondary" onPress={() => go('/manage')} />
      <Button label="Redemption history" variant="ghost" onPress={() => go('/history')} />
      <Button label="Change plan" variant="ghost" onPress={() => go('/plans')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: { ...type.labelSm, color: colors.caramel },
  title: { ...type.headlineMd, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  meta: { ...type.labelSm, color: colors.light.onVariant },
  stat: {
    ...type.headlineMd,
    color: colors.light.onSurface,
    fontVariant: ['tabular-nums'],
  },
  copy: {
    ...type.bodySm,
    color: colors.light.onVariant,
    fontFamily: fonts.mono,
  },
});
