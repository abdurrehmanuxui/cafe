import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, Field, PageHeader, Surface } from '@/components/ui';
import { formatPkr } from '@/data/catalog';
import { go } from '@/lib/nav';
import { colors, type } from '@/theme/tokens';

export default function GiftMembership() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <Screen>
      <PageHeader title="Gift a Membership" onBack={() => router.back()} />
      <View style={styles.hero}>
        <Text style={styles.heroKicker}>Send a month of café visits</Text>
        <Text style={styles.heroTitle}>Coffee Lover · 1 Month</Text>
      </View>
      <Field label="Recipient name" value={name} onChangeText={setName} />
      <Field
        label="Recipient phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <Surface>
        <Text style={styles.meta}>Total</Text>
        <Text style={styles.price}>{formatPkr(3999)}</Text>
      </Surface>
      <Button
        label="Send Gift Membership"
        onPress={() => go('/pay?plan=coffee-lover')}
      />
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
  heroKicker: { ...type.labelSm, color: colors.caramel },
  heroTitle: { ...type.headlineMd, color: colors.white },
  meta: { ...type.labelSm, color: colors.light.onVariant },
  price: { ...type.titleMd, color: colors.light.onSurface, marginTop: 4 },
});
