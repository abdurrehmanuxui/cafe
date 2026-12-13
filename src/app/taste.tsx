import { go } from '@/lib/nav';
import { StyleSheet, Text, View } from 'react-native';

import { HomeBar, SetupProgress, Skip, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button, Chip } from '@/components/ui';
import { drinks } from '@/data/stitch';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function Taste() {
  const { draft, setDraft } = useAppStore();

  const toggle = (item: string) => {
    const next = draft.drinks.includes(item)
      ? draft.drinks.filter((d) => d !== item)
      : [...draft.drinks, item];
    setDraft({ drinks: next });
  };

  return (
    <Screen>
      <TopRow
        back
        right={
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <SetupProgress step={3} />
            <Skip href="/dietary" />
          </View>
        }
      />
      <Text style={styles.title}>What do you love to sip?</Text>
      <Text style={styles.lead}>
        Pick your go-to drinks so we can surface the best cafés and member perks
        near you.
      </Text>
      <View style={styles.wrap}>
        {drinks.map((item) => (
          <Chip
            key={item}
            label={item}
            active={draft.drinks.includes(item)}
            onPress={() => toggle(item)}
          />
        ))}
      </View>
      <Button
        label={`Continue (${draft.drinks.length} selected)`}
        onPress={() => go('/dietary')}
      />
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
