import { useEffect, type ReactNode } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { ChakraPetch_600SemiBold, ChakraPetch_700Bold } from '@expo-google-fonts/chakra-petch';
import {
  IBMPlexSans_400Regular,
  IBMPlexSans_500Medium,
  IBMPlexSans_600SemiBold,
  IBMPlexSans_700Bold,
} from '@expo-google-fonts/ibm-plex-sans';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '@gamedata/theme';
import { initI18n, useTranslation } from '@gamedata/i18n';
import { getDeviceLanguage } from '@gamedata/platform';
import { useSettings } from '@gamedata/settings';

void SplashScreen.preventAutoHideAsync();

initI18n(useSettings.getState().language ?? getDeviceLanguage());

function SafeArea({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.colorBackground }}
      edges={['top', 'left', 'right']}
    >
      {children}
    </SafeAreaView>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  const themeMode = useSettings((s) => s.themeMode);
  const language = useSettings((s) => s.language);
  const { i18n } = useTranslation();

  const [fontsLoaded] = useFonts({
    ChakraPetch_600SemiBold,
    ChakraPetch_700Bold,
    IBMPlexSans_400Regular,
    IBMPlexSans_500Medium,
    IBMPlexSans_600SemiBold,
    IBMPlexSans_700Bold,
  });

  useEffect(() => {
    void i18n.changeLanguage(language ?? getDeviceLanguage());
  }, [language, i18n]);

  useEffect(() => {
    if (fontsLoaded) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider scheme={themeMode === 'system' ? undefined : themeMode}>
      <SafeArea>{children}</SafeArea>
    </ThemeProvider>
  );
}
