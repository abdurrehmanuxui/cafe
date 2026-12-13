export const colors = {
  espresso: '#18181B',
  darkMocha: '#27272A',
  coffee: '#3F3F46',
  caramel: '#D97736',
  mutedGold: '#E08E55',
  warmBeige: '#D4D4D8',
  cream: '#F4F4F5',
  white: '#FFFFFF',
  ivory: '#FAFAFA',
  sage: '#10B981',
  success: '#15803D',
  onSuccess: '#FFFFFF',
  error: '#DC2626',
  onError: '#FFFFFF',
  light: {
    primary: '#18181B',
    onPrimary: '#FFFFFF',
    secondary: '#D97736',
    onSecondary: '#18181B',
    tertiary: '#15803D',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#ECFDF5',
    onTertiaryContainer: '#065F46',
    surface: '#FAFAFA',
    surfaceLow: '#FFFFFF',
    surfaceMid: '#F4F4F5',
    surfaceHigh: '#E4E4E7',
    onSurface: '#18181B',
    onVariant: '#52525B',
    outline: '#71717A',
    outlineVariant: '#E4E4E7',
  },
  dark: {
    primary: '#FAFAFA',
    onPrimary: '#18181B',
    surface: '#18181B',
    surfaceLow: '#27272A',
    surfaceMid: '#3F3F46',
    onSurface: '#FAFAFA',
    onVariant: '#D4D4D8',
    outlineVariant: '#3F3F46',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  section: 40,
  page: 20,
} as const;

export const radius = {
  sm: 8,
  DEFAULT: 12,
  md: 16,
  lg: 20,
  xl: 24,
  full: 9999,
} as const;

export const shadow = {
  card: {
    shadowColor: '#301818',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 3,
  },
} as const;

export const fonts = {
  display: 'PlusJakartaSans_700Bold',
  headline: 'PlusJakartaSans_600SemiBold',
  ui: 'Inter_400Regular',
  uiMedium: 'Inter_500Medium',
  uiSemi: 'Inter_600SemiBold',
  mono: 'SourceCodePro_600SemiBold',
} as const;

export const type = {
  displayLg: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.6,
  },
  headlineLg: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  headlineMd: {
    fontFamily: fonts.headline,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.3,
  },
  titleLg: {
    fontFamily: fonts.uiSemi,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  titleMd: {
    fontFamily: fonts.uiSemi,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: -0.1,
  },
  titleSm: {
    fontFamily: fonts.uiSemi,
    fontSize: 14,
    lineHeight: 20,
  },
  bodyLg: {
    fontFamily: fonts.ui,
    fontSize: 16,
    lineHeight: 24,
  },
  bodyMd: {
    fontFamily: fonts.ui,
    fontSize: 14,
    lineHeight: 20,
  },
  bodySm: {
    fontFamily: fonts.ui,
    fontSize: 12,
    lineHeight: 18,
  },
  labelLg: {
    fontFamily: fonts.uiSemi,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelMd: {
    fontFamily: fonts.uiMedium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  labelSm: {
    fontFamily: fonts.uiMedium,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 0.3,
  },
  monoMd: {
    fontFamily: fonts.mono,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.5,
    fontVariant: ['tabular-nums'] as const,
  },
};
