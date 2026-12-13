import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { HomeBar, TopRow } from '@/components/OnboardingChrome';
import { Screen } from '@/components/Screen';
import { Button } from '@/components/ui';
import { go, replace } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, fonts, radius, type } from '@/theme/tokens';

export default function Otp() {
  const { draft, signIn } = useAppStore();
  const [code, setCode] = useState('');
  const digits = code.replace(/\D/g, '').slice(0, 6);
  const cells = useMemo(() => {
    const arr = digits.split('');
    while (arr.length < 6) arr.push('');
    return arr;
  }, [digits]);

  const pretty = draft.phone.startsWith('+')
    ? draft.phone
    : `+92 ${draft.phone.replace(/\D/g, '').slice(0, 3)} ${draft.phone.replace(/\D/g, '').slice(3)}`;

  return (
    <Screen>
      <TopRow back />
      <Text style={styles.title}>Verify your number</Text>
      <Text style={styles.lead}>
        Enter the 6-digit code sent via SMS to{' '}
        <Text style={styles.mono}>{pretty}</Text>
      </Text>
      <Text
        style={styles.link}
        onPress={() => router.back()}
      >
        Change phone number
      </Text>

      <View style={styles.row}>
        {cells.map((d, i) => (
          <View
            key={i}
            style={[styles.box, d ? styles.boxFilled : styles.boxEmpty]}
          >
            <Text style={styles.digit}>{d}</Text>
          </View>
        ))}
        <TextInput
          value={digits}
          onChangeText={setCode}
          keyboardType="number-pad"
          maxLength={6}
          autoFocus
          style={styles.hidden} // overlay for typing into the 6 boxes
        />
      </View>

      <View style={styles.resendRow}>
        <Text style={styles.hint}>Use 246810 in this demo</Text>
        <Text style={styles.hint}>Resend OTP</Text>
      </View>

      <Button
        label="Verify & Continue"
        disabled={digits.length !== 6}
        onPress={() => {
          if (draft.name.trim()) {
            signIn();
            replace('/setup-complete');
          } else {
            go('/create-account');
          }
        }}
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
  mono: {
    fontFamily: fonts.mono,
    color: colors.light.onSurface,
  },
  link: {
    ...type.labelMd,
    color: colors.light.primary,
    textDecorationLine: 'underline',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  box: {
    flex: 1,
    height: 56,
    borderRadius: radius.DEFAULT,
    backgroundColor: colors.light.surfaceLow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxFilled: {
    borderWidth: 2,
    borderColor: colors.light.primary,
  },
  boxEmpty: {
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
  digit: {
    ...type.titleLg,
    fontFamily: fonts.mono,
    color: colors.light.onSurface,
  },
  hidden: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    opacity: 0.02,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  hint: {
    ...type.bodySm,
    color: colors.light.onVariant,
  },
});
