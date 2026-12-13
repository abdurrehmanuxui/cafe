import { router } from 'expo-router';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader, Surface } from '@/components/ui';
import { formatPkr, plans } from '@/data/catalog';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, spacing, type } from '@/theme/tokens';

export default function ManageMembership() {
  const { session, setAutoRenew } = useAppStore();
  const plan = plans.find((p) => p.id === session?.planId);

  return (
    <Screen>
      <PageHeader title="Manage Membership" onBack={() => router.back()} />
      <Surface>
        <View style={{ gap: spacing.sm }}>
          <Text style={styles.name}>{plan?.name ?? 'No plan'}</Text>
          <Text style={styles.meta}>
            {plan ? `${formatPkr(plan.price)} billed monthly` : 'Choose a plan first'}
          </Text>
          <Text style={styles.meta}>{session?.membershipId}</Text>
        </View>
      </Surface>
      <Surface>
        <View style={styles.row}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={styles.name}>Auto-renew</Text>
            <Text style={styles.meta}>Renews on the 1st in PKR. Demo toggle only.</Text>
          </View>
          <Switch
            value={session?.autoRenew ?? true}
            onValueChange={setAutoRenew}
            trackColor={{ true: colors.caramel }}
          />
        </View>
      </Surface>
      <Button label="Change plan" variant="secondary" onPress={() => go('/plans')} />
      <Button
        label="Pause or cancel"
        variant="danger"
        onPress={() => go('/pause-cancel')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: { ...type.titleMd, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
