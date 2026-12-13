import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { useAppStore } from '@/store/AppStore';
import { colors, fonts } from '@/theme/tokens';

function tabColor(color: unknown) {
  return typeof color === 'string' ? color : colors.light.onVariant;
}

export default function TabsLayout() {
  const dark = useAppStore().session?.appearance === 'dark';
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: dark ? colors.caramel : colors.light.primary,
        tabBarInactiveTintColor: dark ? colors.warmBeige : colors.light.onVariant,
        tabBarStyle: {
          backgroundColor: dark ? colors.darkMocha : colors.light.surfaceLow,
          borderTopColor: dark ? colors.coffee : colors.light.outlineVariant,
          height: 72,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontFamily: fonts.uiMedium,
          fontSize: 11,
          letterSpacing: 0.3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={size}
              color={tabColor(color)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'compass' : 'compass-outline'}
              size={size}
              color={tabColor(color)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="membership"
        options={{
          title: 'Membership',
          tabBarIcon: () => (
            <View style={styles.fab}>
              <Ionicons name="diamond" size={22} color={colors.caramel} />
            </View>
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={[
                styles.fabLabel,
                { color: focused ? colors.light.primary : colors.light.onSurface },
              ]}
            >
              Membership
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{
          title: 'Rewards',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'gift' : 'gift-outline'}
              size={size}
              color={tabColor(color)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              size={size}
              color={tabColor(color)}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: 48,
    height: 48,
    marginTop: -18,
    borderRadius: 24,
    backgroundColor: colors.light.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.light.surfaceLow,
  },
  fabLabel: {
    fontFamily: fonts.uiMedium,
    fontSize: 11,
    letterSpacing: 0.3,
    marginBottom: 4,
  },
});
