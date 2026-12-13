import { go } from '@/lib/nav';
import { StyleSheet, Text, View } from 'react-native';

import { HomeBar, SetupProgress, Skip, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button, Chip } from '@/components/ui';
import { dietOptions } from '@/data/stitch';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function Dietary() {
  const { draft, setDraft } = useAppStore();

  const toggle = (item: string) => {
    const next = draft.diet.includes(item)
      ? draft.diet.filter((d) => d !== item)
      : [...draft.diet, item];
    setDraft({ diet: next });
  };

  return (
    <Screen>
      <TopRow
        back
        right={
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <SetupProgress step={4} />
            <Skip href="/sign-in" />
          </View>
        }
      />
      <Text style={styles.title}>Milk & dietary choices</Text>
      <Text style={styles.lead}>
        We will pre-fill your cup preferences whenever you redeem at a partner
        café.
      </Text>
      <View style={styles.wrap}>
        {dietOptions.map((item) => (
          <Chip
            key={item}
            label={item}
            active={draft.diet.includes(item)}
            onPress={() => toggle(item)}
          />
        ))}
      </View>
      <Button label="Save Preferences" onPress={() => go('/sign-in')} />
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    ...type.displayLg,
    color: colors.light.onSurface,
  },
  lead: {
    ...type.bodyMd,
    color: colors.light.onVariant,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
});
