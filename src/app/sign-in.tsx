import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { HomeBar } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { go, replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, fonts, radius, spacing, type } from '@/theme/tokens';

export default function SignIn() {
  const { draft, setDraft, signIn } = useAppStore();
  const digits = draft.phone.replace(/\D/g, '').replace(/^92/, '');
  const ready = digits.length >= 10;

  const continuePhone = () => {
    setDraft({ phone: `+92 ${digits.slice(0, 3)} ${digits.slice(3)}` });
    go('/otp');
  };

  return (
    <Screen>
      <View style={styles.mark}>
        <Ionicons name="cafe" size={24} color={colors.caramel} />
      </View>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.lead}>
        Sign in with your mobile number to access your coffee credits and café
        pass.
      </Text>

      <Text style={styles.label}>Phone number</Text>
      <View style={styles.phoneRow}>
        <View style={styles.code}>
          <Text style={styles.mono}>+92</Text>
          <Ionicons name="chevron-down" size={16} color={colors.light.onVariant} />
        </View>
        <TextInput
          value={digits}
          onChangeText={(v) => setDraft({ phone: v.replace(/\D/g, '') })}
          placeholder="300 8492104"
          placeholderTextColor={colors.light.outline}
          keyboardType="phone-pad"
          style={styles.input}
        />
      </View>
      <Text style={styles.hint}>We will send a 6-digit verification code via SMS</Text>

      <Button
        label="Continue with Phone"
        disabled={!ready}
        onPress={continuePhone}
      />

      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.or}>or</Text>
        <View style={styles.line} />
      </View>

      <Button
        label="Continue with Apple"
        variant="dark"
        icon="logo-apple"
        onPress={() => {
          signIn(draft.name || 'Alex Raza', draft.phone || '+92 300 8492104');
          replace('/setup-complete');
        }}
      />
      <Button
        label="Continue with Google"
        variant="secondary"
        icon="logo-google"
        onPress={() => {
          signIn(draft.name || 'Alex Raza', draft.phone || '+92 300 8492104');
          replace('/setup-complete');
        }}
      />

      <Text style={styles.legal}>
        By continuing, you agree to Crema’s Terms of Service and Privacy Policy.
      </Text>
      <HomeBar />
    </Screen>
  );
}

const styles = StyleSheet.create({
  mark: {
    width: 48,
    height: 48,
    borderRadius: radius.DEFAULT,
    backgroundColor: colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...type.displayLg,
    color: colors.light.onSurface,
  },
  lead: {
    ...type.bodyMd,
    color: colors.light.onVariant,
  },
  label: {
    ...type.labelMd,
    color: colors.light.onSurface,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  code: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.DEFAULT,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    paddingHorizontal: 12,
    height: 52,
  },
  mono: {
    ...type.monoMd,
    fontFamily: fonts.mono,
    color: colors.light.onSurface,
  },
  input: {
    flex: 1,
    height: 52,
    borderRadius: radius.DEFAULT,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    paddingHorizontal: spacing.md,
    fontFamily: fonts.mono,
    fontSize: 14,
    color: colors.light.onSurface,
  },
  hint: {
    ...type.bodySm,
    color: colors.light.onVariant,
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.light.outlineVariant,
  },
  or: {
    ...type.labelSm,
    color: colors.light.onVariant,
  },
  legal: {
    ...type.bodySm,
    color: colors.light.onVariant,
    textAlign: 'center',
  },
});
