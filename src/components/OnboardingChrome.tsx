import { router } from 'expo-router';
import { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/components/ui';
import { go } from '@/lib/nav';
import { colors, radius, spacing, type } from '@/theme/tokens';

export function HomeBar() {
  return <View style={styles.homeBar} />;
}

export function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <View style={styles.dots} accessibilityLabel={`Step ${step} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i + 1 === step ? styles.dotActive : styles.dotIdle,
          ]}
        />
      ))}
    </View>
  );
}

export function SetupProgress({ step }: { step: number }) {
  return (
    <View style={styles.dots} accessibilityLabel={`Step ${step} of 4`}>
      {[1, 2, 3, 4].map((n) => (
        <View
          key={n}
          style={[
            styles.bar,
            n < step && styles.barDone,
            n === step && styles.barNow,
            n > step && styles.barIdle,
          ]}
        />
      ))}
    </View>
  );
}

export function Skip({ href = '/location' }: { href?: string }) {
  return (
    <Pressable onPress={() => go(href)} hitSlop={8}>
      <Text style={styles.skip}>Skip</Text>
    </Pressable>
  );
}

export function TopRow({
  back,
  right,
}: {
  back?: boolean;
  right?: ReactNode;
}) {
  return (
    <View style={styles.top}>
      {back ? (
        <IconButton
          name="arrow-back"
          accessibilityLabel="Back"
          onPress={() => router.back()}
        />
      ) : (
        <View style={{ width: 40 }} />
      )}
      {right ?? <View style={{ width: 40 }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  homeBar: {
    width: 128,
    height: 4,
    borderRadius: radius.full,
    backgroundColor: colors.light.outlineVariant,
    alignSelf: 'center',
    marginTop: spacing.sm,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 6,
    borderRadius: radius.full,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.light.primary,
  },
  dotIdle: {
    width: 6,
    backgroundColor: colors.light.outlineVariant,
  },
  bar: {
    height: 6,
    borderRadius: radius.full,
  },
  barDone: {
    width: 16,
    backgroundColor: colors.light.primary,
  },
  barNow: {
    width: 24,
    backgroundColor: colors.caramel,
  },
  barIdle: {
    width: 16,
    backgroundColor: colors.light.outlineVariant,
  },
  skip: {
    ...type.labelMd,
    color: colors.light.onVariant,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
});
