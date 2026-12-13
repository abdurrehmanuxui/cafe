import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { Button, PageHeader } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, radius, type } from '@/theme/tokens';

function Picks({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <View style={{ gap: 8 }}>
      <Text style={styles.section}>{label}</Text>
      <View style={styles.row}>
        {options.map((o) => {
          const on = o === value;
          return (
            <Pressable
              key={o}
              onPress={() => onChange(o)}
              style={[styles.opt, on && styles.optOn]}
            >
              <Text style={[styles.optText, on && styles.optTextOn]}>{o}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function Quiz() {
  const [temp, setTemp] = useState('Iced & Crisp');
  const [sweet, setSweet] = useState('Balanced');
  const [roast, setRoast] = useState('Medium');

  return (
    <Screen>
      <PageHeader title="Drink Finder Quiz" onBack={() => router.back()} />
      <Text style={styles.display}>How do you like your coffee?</Text>
      <Text style={styles.lead}>Answer 3 quick picks and we will match your next cup.</Text>
      <Picks
        label="Temperature"
        options={['Hot & Cozy', 'Iced & Crisp']}
        value={temp}
        onChange={setTemp}
      />
      <Picks
        label="Sweetness"
        options={['Unsweetened', 'Balanced', 'Sweet']}
        value={sweet}
        onChange={setSweet}
      />
      <Picks
        label="Roast Strength"
        options={['Mild', 'Medium', 'Bold']}
        value={roast}
        onChange={setRoast}
      />
      <Button
        label="Find My Drink"
        onPress={() =>
          go(temp.startsWith('Iced') ? '/product/spanish-latte' : '/product/cappuccino')
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  display: { ...type.displayLg, color: colors.light.onSurface },
  lead: { ...type.bodyMd, color: colors.light.onVariant },
  section: { ...type.titleSm, color: colors.light.onSurface },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opt: {
    flexGrow: 1,
    borderRadius: radius.DEFAULT,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    padding: 12,
    alignItems: 'center',
  },
  optOn: { backgroundColor: colors.light.primary, borderColor: colors.light.primary },
  optText: { ...type.labelMd, color: colors.light.onSurface },
  optTextOn: { color: colors.white },
});
