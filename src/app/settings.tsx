import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { PageHeader, Surface } from '@/components/ui';
import { replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, radius, type } from '@/theme/tokens';

function Toggle({
  left,
  right,
  value,
  onLeft,
  onRight,
}: {
  left: string;
  right: string;
  value: boolean;
  onLeft: () => void;
  onRight: () => void;
}) {
  return (
    <View style={styles.toggle}>
      <Pressable onPress={onLeft} style={[styles.pill, value && styles.pillOn]}>
        <Text style={[styles.pillText, value && styles.pillTextOn]}>{left}</Text>
      </Pressable>
      <Pressable onPress={onRight} style={[styles.pill, !value && styles.pillOn]}>
        <Text style={[styles.pillText, !value && styles.pillTextOn]}>{right}</Text>
      </Pressable>
    </View>
  );
}

export default function Settings() {
  const { session, setLanguage, setAppearance, signOut } = useAppStore();
  const en = session?.language !== 'ur';
  const light = session?.appearance !== 'dark';

  return (
    <Screen>
      <PageHeader title="Settings" onBack={() => router.back()} />
      <Surface padded={false}>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Language</Text>
            <Text style={styles.hint}>English / اردو</Text>
          </View>
          <Toggle
            left="EN"
            right="اردو"
            value={en}
            onLeft={() => setLanguage('en')}
            onRight={() => setLanguage('ur')}
          />
        </View>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.label}>Appearance</Text>
            <Text style={styles.hint}>Light / Dark theme</Text>
          </View>
          <Toggle
            left="Light"
            right="Dark"
            value={light}
            onLeft={() => setAppearance('light')}
            onRight={() => setAppearance('dark')}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Location Access</Text>
          <Text style={styles.hint}>City chips only</Text>
        </View>
      </Surface>
      <Surface padded={false}>
        <View style={styles.row}>
          <Text style={styles.label}>Privacy & Security</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Terms & Privacy Policy</Text>
        </View>
      </Surface>
      <Pressable
        onPress={() => {
          signOut();
          replace('/onboarding');
        }}
        style={styles.rowBtn}
      >
        <Text style={styles.label}>Log Out</Text>
      </Pressable>
      <Text style={styles.delete}>Delete Account is disabled in this demo.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.outlineVariant,
  },
  rowBtn: {
    backgroundColor: colors.light.surfaceLow,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    padding: 16,
  },
  label: { ...type.bodyMd, color: colors.light.onSurface },
  hint: { ...type.bodySm, color: colors.light.onVariant },
  delete: { ...type.bodySm, color: colors.error, textAlign: 'center' },
  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.light.surfaceMid,
    borderRadius: 999,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
  pill: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999 },
  pillOn: { backgroundColor: colors.light.primary },
  pillText: { ...type.labelSm, color: colors.light.onVariant },
  pillTextOn: { color: colors.white },
});
