import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, fonts, radius, type } from '@/theme/tokens';

export default function Splash() {
  useEffect(() => {
    const t = setTimeout(() => router.replace('/onboarding'), 1800);
    return () => clearTimeout(t);
  }, []);

  const body = (
    <SafeAreaView style={styles.safe}>
      <View style={styles.center}>
        <View style={styles.mark}>
          <Ionicons name="cafe" size={40} color={colors.caramel} />
        </View>
        <Text style={styles.title}>Crema</Text>
        <Text style={styles.tag}>One membership. Endless cafés.</Text>
      </View>
      <View style={styles.footer}>
        <View style={styles.dots}>
          <View style={[styles.dot, { backgroundColor: colors.caramel }]} />
          <View style={[styles.dot, { backgroundColor: colors.coffee }]} />
          <View style={[styles.dot, { backgroundColor: colors.coffee }]} />
        </View>
        <Text style={styles.cities}>Faisalabad · Lahore · Islamabad · Karachi</Text>
        <View style={styles.bar} />
      </View>
    </SafeAreaView>
  );

  if (Platform.OS === 'web') {
    return <View style={styles.web}>{body}</View>;
  }
  return body;
}

const styles = StyleSheet.create({
  web: {
    flex: 1,
    backgroundColor: colors.espresso,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  safe: {
    flex: 1,
    backgroundColor: colors.espresso,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  mark: {
    width: 96,
    height: 96,
    borderRadius: radius.xl,
    backgroundColor: colors.darkMocha,
    borderWidth: 1,
    borderColor: colors.coffee,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...type.displayLg,
    fontSize: 40,
    lineHeight: 46,
    color: colors.white,
    fontFamily: fonts.display,
  },
  tag: {
    ...type.bodyMd,
    color: colors.warmBeige,
  },
  footer: {
    alignItems: 'center',
    gap: 16,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  cities: {
    ...type.labelSm,
    color: colors.warmBeige,
  },
  bar: {
    width: 128,
    height: 4,
    borderRadius: 99,
    backgroundColor: colors.warmBeige,
    opacity: 0.4,
  },
});
