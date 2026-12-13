import { type ReactNode } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/theme/tokens';

export function Screen({
  children,
  scroll = true,
  style,
  tone = 'light',
  layout = 'phone',
}: {
  children: ReactNode;
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
  tone?: 'light' | 'dark';
  layout?: 'phone' | 'desk';
}) {
  const inner = (
    <View style={[styles.frame, style]}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, { flex: 1 }]}>{children}</View>
      )}
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.safe, tone === 'dark' && { backgroundColor: colors.espresso }]}
      edges={['top', 'left', 'right']}
    >
      {Platform.OS === 'web' ? (
        <View style={[styles.webShell, layout === 'desk' && styles.deskShell]}>{inner}</View>
      ) : (
        inner
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.light.surface,
  },
  webShell: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  deskShell: {
    maxWidth: 1120,
  },
  frame: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.page,
    paddingBottom: spacing.section,
    gap: spacing.lg,
  },
});
