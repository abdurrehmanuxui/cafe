import { Ionicons } from '@expo/vector-icons';
import { usePathname } from 'expo-router';
import { type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { go } from '@/lib/nav';
import { colors, fonts, radius, type } from '@/theme/tokens';

export type DeskLink = {
  href: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export function DeskShell({
  brand,
  role,
  footerTitle,
  footerHint,
  links,
  children,
  memberHref,
}: {
  brand: string;
  role: string;
  footerTitle: string;
  footerHint: string;
  links: DeskLink[];
  children: ReactNode;
  memberHref: string;
}) {
  const path = usePathname();

  return (
    <Screen layout="desk" scroll={false}>
      <View style={styles.wrap}>
        <View style={styles.side}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Ionicons name="cafe" size={20} color={colors.caramel} />
            </View>
            <View>
              <Text style={styles.brand}>{brand}</Text>
              <Text style={styles.role}>{role}</Text>
            </View>
          </View>
          <ScrollView contentContainerStyle={{ gap: 4 }}>
            {links.map((l) => {
              const on =
                l.href === '/partner' || l.href === '/admin'
                  ? path === l.href || path === `${l.href}/`
                  : path.startsWith(l.href);
              return (
                <Pressable
                  key={l.href}
                  onPress={() => go(l.href)}
                  style={[styles.nav, on && styles.navOn]}
                >
                  <Ionicons
                    name={l.icon}
                    size={18}
                    color={on ? colors.caramel : colors.warmBeige}
                  />
                  <Text style={[styles.navText, on && { color: colors.white }]}>{l.label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <Pressable onPress={() => go(memberHref)} style={styles.footer}>
            <Text style={styles.footerTitle}>{footerTitle}</Text>
            <Text style={styles.role}>{footerHint}</Text>
            <Text style={styles.back}>Back to member app</Text>
          </Pressable>
        </View>
        <ScrollView
          style={styles.main}
          contentContainerStyle={styles.mainInner}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </View>
    </Screen>
  );
}

export function KpiGrid({
  items,
}: {
  items: { label: string; value: string; hint: string }[];
}) {
  return (
    <View style={styles.kpis}>
      {items.map((k) => (
        <View key={k.label} style={styles.kpi}>
          <Text style={styles.kpiLabel}>{k.label}</Text>
          <Text style={styles.kpiValue}>{k.value}</Text>
          <Text style={styles.kpiHint}>{k.hint}</Text>
        </View>
      ))}
    </View>
  );
}

export function DataCard({
  title,
  rows,
}: {
  title: string;
  rows: { title: string; meta: string; right?: string }[];
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {rows.map((r) => (
        <View key={`${r.title}-${r.meta}`} style={styles.row}>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowTitle}>{r.title}</Text>
            <Text style={styles.rowMeta}>{r.meta}</Text>
          </View>
          {r.right ? <Text style={styles.rowRight}>{r.right}</Text> : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, flexDirection: 'row', gap: 12, minHeight: 520 },
  side: {
    width: 220,
    backgroundColor: colors.espresso,
    borderRadius: radius.lg,
    padding: 14,
    gap: 16,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.darkMocha,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.coffee,
  },
  brand: { ...type.headlineMd, color: colors.white, fontSize: 20 },
  role: { ...type.labelSm, color: colors.warmBeige },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  navOn: { backgroundColor: colors.darkMocha },
  navText: { ...type.labelMd, color: colors.warmBeige, flex: 1 },
  footer: {
    backgroundColor: colors.darkMocha,
    borderRadius: 8,
    padding: 12,
    gap: 2,
  },
  footerTitle: { ...type.titleSm, color: colors.white },
  back: { ...type.labelSm, color: colors.caramel, marginTop: 6 },
  main: { flex: 1 },
  mainInner: { gap: 16, paddingBottom: 24 },
  kpis: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  kpi: {
    flexGrow: 1,
    minWidth: 140,
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    borderRadius: radius.lg,
    padding: 14,
    gap: 4,
  },
  kpiLabel: { ...type.labelSm, color: colors.light.onVariant },
  kpiValue: { ...type.headlineMd, color: colors.light.onSurface },
  kpiHint: { ...type.labelSm, color: colors.light.onVariant },
  card: {
    backgroundColor: colors.light.surfaceLow,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  cardTitle: {
    ...type.titleMd,
    color: colors.light.onSurface,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.outlineVariant,
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.outlineVariant,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowTitle: { ...type.titleSm, color: colors.light.onSurface },
  rowMeta: { ...type.bodySm, color: colors.light.onVariant, marginTop: 2 },
  rowRight: { ...type.labelSm, fontFamily: fonts.mono, color: colors.light.onSurface },
});
