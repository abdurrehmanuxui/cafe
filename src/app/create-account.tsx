import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { HomeBar, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, fonts, radius, spacing, type } from '@/theme/tokens';

export default function CreateAccount() {
  const { draft, setDraft, signIn } = useAppStore();
  const digits = draft.phone.replace(/\D/g, '').replace(/^92/, '');
  const canCreate = draft.name.trim().length > 1 && digits.length >= 10;

  return (
    <Screen>
      <TopRow
        back
        right={
          <Text style={styles.navTitle}>Create Account</Text>
        }
      />

      <View style={styles.photoWrap}>
        <View style={styles.photo}>
          <Ionicons name="camera-outline" size={28} color={colors.light.onVariant} />
        </View>
        <Text style={styles.photoHint}>Add profile photo (optional)</Text>
      </View>

      <Text style={styles.label}>Full name</Text>
      <TextInput
        value={draft.name}
        onChangeText={(name) => setDraft({ name })}
        placeholder="Alex Mercer"
        placeholderTextColor={colors.light.outline}
        autoCapitalize="words"
        style={styles.input}
      />

      <Text style={styles.label}>Email address</Text>
      <TextInput
        value={draft.email}
        onChangeText={(email) => setDraft({ email })}
        placeholder="alex.mercer@cremaclub.pk"
        placeholderTextColor={colors.light.outline}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <Text style={styles.label}>Phone number</Text>
      <View style={styles.phoneRow}>
        <View style={styles.code}>
          <Text style={styles.mono}>+92</Text>
        </View>
        <TextInput
          value={digits}
          onChangeText={(v) => setDraft({ phone: v.replace(/\D/g, '') })}
          placeholder="300 8492104"
          placeholderTextColor={colors.light.outline}
          keyboardType="phone-pad"
          style={[styles.input, { flex: 1 }]}
        />
      </View>

      <Button
        label="Create Account"
        disabled={!canCreate}
        onPress={() => {
          signIn(draft.name, `+92 ${digits.slice(0, 3)} ${digits.slice(3)}`);
          replace('/setup-complete');
        }}
      />
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  navTitle: {
    ...type.titleMd,
    color: colors.light.onSurface,
  },
  photoWrap: {
    alignItems: 'center',
    gap: 8,
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.light.outline,
    backgroundColor: colors.light.surfaceMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoHint: {
    ...type.labelSm,
    color: colors.light.onVariant,
  },
  label: {
    ...type.labelMd,
    color: colors.light.onSurface,
  },
  input: {
    height: 52,
    borderRadius: radius.DEFAULT,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    paddingHorizontal: spacing.md,
    ...type.bodyMd,
    color: colors.light.onSurface,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: 8,
  },
  code: {
    height: 52,
    borderRadius: radius.DEFAULT,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceMid,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  mono: {
    ...type.monoMd,
    fontFamily: fonts.mono,
    color: colors.light.onSurface,
  },
});
