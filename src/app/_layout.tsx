import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import {
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { SourceCodePro_600SemiBold } from '@expo-google-fonts/source-code-pro';
import { useFonts } from 'expo-font';
import { Stack, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { replace } from '@/lib/nav';
import { AppStoreProvider, useAppStore } from '@/store/AppStore';
import { colors } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync();

function Gate() {
  const { ready, session } = useAppStore();
  const segments = useSegments();

  useEffect(() => {
    if (!ready) return;
    const root = segments[0];
    const publicRoute = [
      'index',
      'splash',
      'onboarding',
      'onboarding-cafes',
      'onboarding-benefits',
      'onboarding-pass',
      'location',
      'taste',
      'dietary',
      'sign-in',
      'otp',
      'create-account',
      'setup-complete',
    ].includes(String(root ?? ''));
    if (!session && !publicRoute) {
      replace('/splash');
      return;
    }
    if (
      session &&
      publicRoute &&
      String(root) !== 'setup-complete' &&
      String(root) !== 'create-account'
    ) {
      replace('/(tabs)');
    }
  }, [ready, session, segments]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.light.surface },
        animation: 'fade',
      }}
    />
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    SourceCodePro_600SemiBold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <AppStoreProvider>
      <StatusBar style="auto" />
      <Gate />
    </AppStoreProvider>
  );
}
