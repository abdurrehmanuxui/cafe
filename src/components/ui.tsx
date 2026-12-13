import { Ionicons } from '@expo/vector-icons';
import { type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type PressableProps,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { colors, fonts, radius, shadow, spacing, type } from '@/theme/tokens';

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  loading,
  style,
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark' | 'danger';
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const palette =
    variant === 'primary'
      ? styles.primary
      : variant === 'secondary'
        ? styles.secondary
        : variant === 'dark'
          ? styles.dark
          : variant === 'danger'
            ? styles.danger
            : styles.ghost;
  const labelColor =
    variant === 'primary' || variant === 'dark'
      ? colors.light.onPrimary
      : variant === 'danger'
        ? colors.error
        : colors.light.onSurface;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.btn,
        palette,
        pressed && { opacity: 0.86 },
        (disabled || loading) && { opacity: 0.45 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={labelColor} />
      ) : (
        <>
          {icon ? (
            <Ionicons name={icon} size={18} color={labelColor} />
          ) : null}
          <Text style={[styles.btnLabel, { color: labelColor }]}>{label}</Text>
        </>
      )}
    </Pressable>
  );
}

export function IconButton({
  name,
  onPress,
  accessibilityLabel,
  tone = 'light',
}: {
  name: keyof typeof Ionicons.glyphMap;
  onPress?: PressableProps['onPress'];
  accessibilityLabel: string;
  tone?: 'light' | 'dark';
}) {
  const dark = tone === 'dark';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.iconBtn,
        dark && styles.iconBtnDark,
        pressed && { opacity: 0.7 },
      ]}
    >
      <Ionicons
        name={name}
        size={20}
        color={dark ? colors.white : colors.light.onSurface}
      />
    </Pressable>
  );
}

export function Chip({
  label,
  active,
  onPress,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

export function Field({
  label,
  style,
  ...props
}: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.light.onVariant}
        style={[styles.input, style]}
        {...props}
      />
    </View>
  );
}

export function Surface({
  children,
  style,
  padded = true,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
}) {
  return (
    <View style={[styles.surface, padded && { padding: spacing.md }, style]}>
      {children}
    </View>
  );
}

export function MenuRow({
  label,
  hint,
  onPress,
}: {
  label: string;
  hint?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.menuRow, pressed && { opacity: 0.75 }]}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.menuLabel}>{label}</Text>
        {hint ? <Text style={styles.menuHint}>{hint}</Text> : null}
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.light.onVariant} />
    </Pressable>
  );
}

export function PageHeader({
  title,
  onBack,
  tone = 'light',
}: {
  title: string;
  onBack?: () => void;
  tone?: 'light' | 'dark';
}) {
  return (
    <View style={styles.pageHeader}>
      <IconButton
        name="arrow-back"
        accessibilityLabel="Back"
        onPress={onBack}
        tone={tone}
      />
      <Text
        style={[
          type.titleMd,
          { color: tone === 'dark' ? colors.white : colors.light.onSurface },
        ]}
      >
        {title}
      </Text>
      <View style={{ width: 40 }} />
    </View>
  );
}

export function Heading({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return <Text style={[type.headlineMd, { color: colors.light.onSurface }, style]}>{children}</Text>;
}

export function Body({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <Text style={[type.bodyMd, { color: colors.light.onVariant }, style]}>{children}</Text>
  );
}

export function Badge({
  label,
  tone = 'amber',
}: {
  label: string;
  tone?: 'amber' | 'green' | 'neutral';
}) {
  const bg =
    tone === 'green'
      ? colors.light.tertiaryContainer
      : tone === 'amber'
        ? '#FFF7ED'
        : colors.light.surfaceMid;
  const fg =
    tone === 'green'
      ? colors.light.onTertiaryContainer
      : tone === 'amber'
        ? colors.caramel
        : colors.light.onVariant;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[type.labelSm, { color: fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    minHeight: 52,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  primary: {
    backgroundColor: colors.light.primary,
  },
  secondary: {
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  dark: {
    backgroundColor: colors.espresso,
  },
  danger: {
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.error,
  },
  btnLabel: {
    ...type.labelLg,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnDark: {
    backgroundColor: colors.darkMocha,
    borderColor: colors.coffee,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
  chipActive: {
    backgroundColor: colors.light.primary,
    borderColor: colors.light.primary,
  },
  chipText: {
    ...type.labelMd,
    color: colors.light.onSurface,
  },
  chipTextActive: {
    color: colors.light.onPrimary,
  },
  fieldLabel: {
    ...type.labelMd,
    color: colors.light.onVariant,
  },
  input: {
    height: 52,
    borderRadius: radius.DEFAULT,
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    paddingHorizontal: spacing.md,
    ...type.bodyLg,
    color: colors.light.onSurface,
    fontFamily: fonts.ui,
  },
  surface: {
    backgroundColor: colors.light.surfaceLow,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    ...shadow.card,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.light.surfaceLow,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.outlineVariant,
  },
  menuLabel: {
    ...type.bodyMd,
    color: colors.light.onSurface,
  },
  menuHint: {
    ...type.bodySm,
    color: colors.light.onVariant,
    marginTop: 2,
  },
  pageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
});
