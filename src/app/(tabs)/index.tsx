import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CafeCard } from '@/components/CafeCard';
import { Screen } from '@/components/Screen';
import { Button, IconButton } from '@/components/ui';
import { cafes, cityName, formatPkr, menu, plans } from '@/data/catalog';
import { images } from '@/data/stitch';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, fonts, radius, spacing, type } from '@/theme/tokens';

export default function Home() {
  const { session, setCity } = useAppStore();
  const dark = session?.appearance === 'dark';
  const nearby = cafes.filter((c) => c.city === session?.city);
  const plan = plans.find((p) => p.id === session?.planId);
  const first = session?.name.split(' ')[0] ?? 'Alex';
  const expiring = Boolean(plan && (session?.drinksLeft ?? 0) <= 2);

  if (!plan) {
    return (
      <Screen tone={dark ? 'dark' : 'light'}>
        <Header name={first} city={session ? cityName(session.city) : 'Faisalabad'} dark={dark} />
        <View style={styles.promo}>
          <Text style={styles.promoKicker}>One Pass · 40+ Cafés</Text>
          <Text style={styles.promoTitle}>Your coffee journey starts here.</Text>
          <Text style={styles.promoCopy}>
            Save up to 35% on your daily cappuccino, Spanish latte, and bakery
            snacks with one monthly membership.
          </Text>
          <Pressable style={styles.amberBtn} onPress={() => go('/plans')}>
            <Text style={styles.amberLabel}>Explore Memberships</Text>
          </Pressable>
        </View>
        <Text style={styles.section}>Popular Plans</Text>
        {plans.slice(0, 3).map((p) => (
          <Pressable key={p.id} style={[styles.planRow, p.featured && styles.planFeatured]} onPress={() => go('/plans')}>
            <View>
              <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                <Text style={styles.planName}>{p.name}</Text>
                {p.featured ? (
                  <View style={styles.pop}>
                    <Text style={styles.popText}>Popular</Text>
                  </View>
                ) : null}
              </View>
              <Text style={styles.sub}>
                {p.drinks} coffees{p.snacks ? ` · ${p.snacks} snacks` : ''} / month
              </Text>
            </View>
            <Text style={styles.mono}>{formatPkr(p.price)}</Text>
          </Pressable>
        ))}
      </Screen>
    );
  }

  if (!nearby.length) {
    return (
      <Screen tone={dark ? 'dark' : 'light'}>
        <Header name={first} city={session ? cityName(session.city) : ''} dark={dark} />
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="compass-outline" size={40} color={colors.darkMocha} />
          </View>
          <Text style={styles.promoTitle}>No partner cafés nearby yet</Text>
          <Text style={styles.lead}>
            We are expanding quickly across Pakistan. Adjust your search radius
            or let us notify you when a café joins your neighborhood.
          </Text>
          <Button label="Browse All Available Cafés" onPress={() => go('/(tabs)/explore')} />
          <Button
            label="Change Location"
            variant="secondary"
            onPress={() => setCity('faisalabad')}
          />
        </View>
      </Screen>
    );
  }

  const coffeePct = session ? session.drinksLeft / Math.max(session.drinksTotal, 1) : 0;
  const snackPct = session ? session.snacksLeft / Math.max(session.snacksTotal, 1) : 0;
  const shortId = session?.membershipId.replace('CRM-', 'CRM-').slice(-8) ?? 'CRM-8492';

  return (
    <Screen tone={dark ? 'dark' : 'light'}>
      <View style={styles.top}>
        <Image source={{ uri: images.portrait }} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.hello, dark && styles.onDark]}>
            {dark ? 'Good evening' : 'Good morning'}, {first}
          </Text>
          <View style={styles.loc}>
            <Ionicons name="location" size={14} color={dark ? colors.caramel : colors.darkMocha} />
            <Text style={[styles.locText, dark && styles.varDark]}>
              {session ? cityName(session.city) : 'Faisalabad'}, Pakistan
            </Text>
            <Ionicons name="chevron-down" size={16} color={dark ? colors.warmBeige : colors.light.onVariant} />
          </View>
        </View>
        <IconButton
          name="notifications-outline"
          accessibilityLabel="Notifications"
          tone={dark ? 'dark' : 'light'}
          onPress={() => go('/notifications')}
        />
      </View>

      {expiring ? (
        <View style={styles.warn}>
          <View style={styles.warnRow}>
            <Ionicons name="time-outline" size={20} color={colors.espresso} />
            <Text style={styles.warnTitle}>Membership expires in 2 days</Text>
            <Text style={styles.warnDate}>14 Jan</Text>
          </View>
          <Text style={styles.warnCopy}>
            You still have {session?.drinksLeft} coffee credits and{' '}
            {session?.snacksLeft} snack credit remaining on your {plan.name} plan.
          </Text>
          <Button
            label={`Renew Membership (${formatPkr(plan.price)})`}
            onPress={() => go('/plans')}
          />
        </View>
      ) : (
        <View style={styles.pass}>
          <View style={styles.passTop}>
            <View>
              <Text style={styles.passKicker}>Active Membership</Text>
              <Text style={styles.passName}>{plan.name}</Text>
            </View>
            <View style={styles.idPill}>
              <Text style={styles.idText}>{shortId}</Text>
            </View>
          </View>
          <View style={styles.credits}>
            <Credit
              label="Coffee Credits"
              icon="cafe"
              value={`${session?.drinksLeft}`}
              of={`${session?.drinksTotal} left`}
              fill={coffeePct}
              color={colors.caramel}
            />
            <Credit
              label="Snack Credits"
              icon="nutrition"
              value={`${session?.snacksLeft}`}
              of={`${session?.snacksTotal} left`}
              fill={snackPct || 1}
              color={colors.sage}
            />
          </View>
          <View style={styles.passFoot}>
            <Text style={styles.passMeta}>Renews 14 Jan · Save Rs. 2,100+</Text>
            <Pressable style={styles.viewBtn} onPress={() => go('/(tabs)/membership')}>
              <Text style={styles.viewLabel}>View Membership</Text>
            </Pressable>
          </View>
        </View>
      )}

      <View style={styles.banner}>
        <Image source={{ uri: images.banner }} style={styles.bannerImg} />
        <View style={styles.bannerBody}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Your next favorite coffee is waiting.</Text>
            <Text style={styles.sub}>{nearby.length} participating cafés open near you</Text>
          </View>
          <Pressable style={styles.smallPrimary} onPress={() => go('/(tabs)/explore')}>
            <Text style={styles.smallPrimaryText}>Explore Cafés</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.rowBetween}>
        <Text style={[styles.section, dark && styles.onDark]}>Open Late Near You</Text>
        <Text style={styles.link} onPress={() => go('/(tabs)/explore')}>
          See all
        </Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 16 }}>
        {nearby.map((cafe) => (
          <CafeCard key={cafe.id} cafe={cafe} onPress={() => go(`/cafe/${cafe.id}`)} />
        ))}
      </ScrollView>

      <View style={styles.rowBetween}>
        <Text style={styles.section}>Your Favorite Drinks</Text>
        <Text style={styles.link} onPress={() => go('/product/spanish-latte')}>
          Quick redeem
        </Text>
      </View>
      {menu.slice(0, 1).map((item) => (
        <Pressable
          key={item.id}
          style={styles.fav}
          onPress={() => go(`/product/${item.id}`)}
        >
          <Image source={{ uri: item.image }} style={styles.favImg} />
          <View style={{ flex: 1, gap: 2 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.favName}>{item.name}</Text>
              <View style={styles.creditPill}>
                <Text style={styles.creditPillText}>1 Credit</Text>
              </View>
            </View>
            <Text style={styles.sub}>Available at Brew Lab · Second Cup</Text>
          </View>
          <Ionicons name="qr-code-outline" size={20} color={colors.light.onVariant} />
        </Pressable>
      ))}
    </Screen>
  );
}

function Header({
  name,
  city,
  dark,
}: {
  name: string;
  city: string;
  dark?: boolean;
}) {
  return (
    <View style={styles.top}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.hello, dark && styles.onDark]}>Hello, {name}</Text>
        <View style={styles.loc}>
          <Ionicons name="location" size={14} color={dark ? colors.caramel : colors.darkMocha} />
          <Text style={[styles.locText, dark && styles.varDark]}>{city}, Pakistan</Text>
        </View>
      </View>
      <IconButton
        name="notifications-outline"
        accessibilityLabel="Notifications"
        tone={dark ? 'dark' : 'light'}
        onPress={() => go('/notifications')}
      />
    </View>
  );
}

function Credit({
  label,
  icon,
  value,
  of,
  fill,
  color,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  of: string;
  fill: number;
  color: string;
}) {
  return (
    <View style={styles.creditBox}>
      <View style={styles.rowBetween}>
        <Text style={styles.creditLabel}>{label}</Text>
        <Ionicons name={icon} size={16} color={colors.caramel} />
      </View>
      <Text style={styles.creditValue}>
        {value} <Text style={styles.creditOf}>/ {of}</Text>
      </Text>
      <View style={styles.bar}>
        <View style={[styles.barFill, { width: `${Math.min(100, fill * 100)}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.light.surfaceMid },
  hello: { ...type.headlineMd, color: colors.light.onSurface },
  onDark: { color: colors.white },
  varDark: { color: colors.warmBeige },
  loc: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  locText: { ...type.labelMd, color: colors.light.onVariant },
  promo: {
    backgroundColor: colors.espresso,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: 8,
  },
  promoKicker: { ...type.labelSm, color: colors.caramel, textTransform: 'uppercase', letterSpacing: 1 },
  promoTitle: { ...type.displayLg, color: colors.white, fontSize: 28, lineHeight: 34 },
  promoCopy: { ...type.bodyMd, color: colors.warmBeige },
  amberBtn: {
    marginTop: 8,
    backgroundColor: colors.caramel,
    borderRadius: radius.DEFAULT,
    paddingVertical: 12,
    alignItems: 'center',
  },
  amberLabel: { ...type.labelLg, color: colors.espresso },
  section: { ...type.titleLg, color: colors.light.onSurface },
  planRow: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
    padding: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planFeatured: { borderWidth: 2, borderColor: colors.light.primary, backgroundColor: colors.light.surfaceMid },
  planName: { ...type.titleSm, color: colors.light.onSurface },
  pop: { backgroundColor: colors.caramel, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  popText: { ...type.labelSm, color: colors.espresso },
  sub: { ...type.bodySm, color: colors.light.onVariant },
  mono: { ...type.monoMd, fontFamily: fonts.mono, color: colors.light.onSurface },
  empty: { alignItems: 'center', gap: 12, paddingTop: 40 },
  emptyIcon: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.light.surfaceMid,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lead: { ...type.bodyMd, color: colors.light.onVariant, textAlign: 'center' },
  pass: {
    backgroundColor: colors.espresso,
    borderRadius: radius.xl,
    padding: spacing.md,
    gap: spacing.md,
  },
  passTop: { flexDirection: 'row', justifyContent: 'space-between' },
  passKicker: { ...type.labelSm, color: colors.warmBeige, textTransform: 'uppercase', letterSpacing: 1 },
  passName: { ...type.headlineMd, color: colors.white },
  idPill: {
    borderRadius: 999,
    backgroundColor: colors.darkMocha,
    borderWidth: 1,
    borderColor: colors.coffee,
    paddingHorizontal: 12,
    paddingVertical: 4,
    height: 28,
    justifyContent: 'center',
  },
  idText: { ...type.monoMd, fontFamily: fonts.mono, color: colors.warmBeige, fontSize: 12 },
  credits: { flexDirection: 'row', gap: 8 },
  creditBox: { flex: 1, backgroundColor: colors.darkMocha, borderRadius: radius.DEFAULT, padding: 12, gap: 6 },
  creditLabel: { ...type.labelSm, color: colors.warmBeige },
  creditValue: { ...type.titleLg, color: colors.white },
  creditOf: { ...type.labelMd, color: colors.warmBeige, fontWeight: '400' },
  bar: { height: 6, borderRadius: 99, backgroundColor: colors.espresso, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 99 },
  passFoot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  passMeta: { ...type.bodySm, color: colors.warmBeige, flex: 1 },
  viewBtn: { backgroundColor: colors.caramel, borderRadius: radius.DEFAULT, paddingHorizontal: 14, paddingVertical: 8 },
  viewLabel: { ...type.labelMd, color: colors.espresso },
  banner: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceMid,
  },
  bannerImg: { width: '100%', height: 160 },
  bannerBody: { padding: spacing.md, flexDirection: 'row', gap: 12, alignItems: 'center' },
  bannerTitle: { ...type.headlineMd, color: colors.light.onSurface, fontSize: 20 },
  smallPrimary: {
    backgroundColor: colors.light.primary,
    borderRadius: radius.DEFAULT,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  smallPrimaryText: { ...type.labelMd, color: colors.white },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  link: { ...type.labelMd, color: colors.darkMocha },
  fav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
    backgroundColor: colors.light.surfaceLow,
  },
  favImg: { width: 64, height: 64, borderRadius: radius.DEFAULT, backgroundColor: colors.light.surfaceMid },
  favName: { ...type.titleSm, color: colors.light.onSurface, flex: 1 },
  creditPill: { backgroundColor: colors.caramel, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2 },
  creditPillText: { ...type.labelSm, color: colors.espresso },
  warn: {
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.caramel,
    borderRadius: radius.xl,
    padding: spacing.md,
    gap: 10,
  },
  warnRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  warnTitle: { ...type.titleMd, color: colors.espresso, flex: 1 },
  warnDate: { ...type.labelSm, color: colors.espresso },
  warnCopy: { ...type.bodySm, color: colors.espresso },
});
