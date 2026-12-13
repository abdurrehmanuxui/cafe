import { Image, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { MenuRow, Surface } from '@/components/ui';
import { plans } from '@/data/catalog';
import { images } from '@/data/stitch';
import { go } from '@/lib/nav';
import { useAppStore } from '@/store/AppStore';
import { colors, type } from '@/theme/tokens';

export default function Profile() {
  const { session } = useAppStore();
  const plan = plans.find((p) => p.id === session?.planId);

  return (
    <Screen>
      <View style={styles.head}>
        <Image source={{ uri: images.portrait }} style={styles.avatar} />
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={styles.name}>{session?.name}</Text>
          <Text style={styles.meta}>{session?.membershipId}</Text>
        </View>
      </View>
      <Surface>
        <Text style={styles.plan}>{plan ? `${plan.name} Member` : 'No plan yet'}</Text>
        <Text style={styles.meta}>
          {session?.points ?? 0} pts · {session?.drinksLeft ?? 0} coffees left
        </Text>
      </Surface>
      <View style={styles.group}>
        <MenuRow label="Edit Profile" onPress={() => go('/edit-profile')} />
        <MenuRow label="Saved Cafés" onPress={() => go('/saved')} />
        <MenuRow label="Notifications" onPress={() => go('/notifications')} />
        <MenuRow label="Gift a membership" onPress={() => go('/gift')} />
        <MenuRow label="Crema for Teams" onPress={() => go('/teams')} />
        <MenuRow label="Monthly recap" onPress={() => go('/recap')} />
        <MenuRow label="Help & Support" onPress={() => go('/help')} />
        <MenuRow label="Settings" onPress={() => go('/settings')} />
        <MenuRow
          label="Partner portal"
          hint="Brew Lab dashboard"
          onPress={() => go('/partner')}
        />
        <MenuRow
          label="Super admin"
          hint="Platform operations"
          onPress={() => go('/admin')}
        />
        <MenuRow
          label="Barista scanner"
          hint="Counter camera demo"
          onPress={() => go('/partner-scan')}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 64, height: 64, borderRadius: 32 },
  name: { ...type.headlineMd, color: colors.light.onSurface },
  meta: { ...type.bodySm, color: colors.light.onVariant },
  plan: { ...type.titleSm, color: colors.light.onSurface },
  group: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.light.outlineVariant,
  },
});
