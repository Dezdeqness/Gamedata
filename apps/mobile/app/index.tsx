import { View, Text, StyleSheet } from 'react-native';
import { lightTheme } from '@receptus/tokens';
import { initI18n, useTranslation } from '@receptus/i18n';
import { getDeviceLanguage } from '@receptus/platform';

initI18n(getDeviceLanguage());

export default function Root() {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Receptus</Text>
      <Text style={styles.subtitle}>{t('app.tagline')} 🍳</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: lightTheme.spacingSm,
    backgroundColor: lightTheme.colorBackground,
  },
  brand: {
    fontSize: lightTheme.fontSizeXxl,
    fontWeight: lightTheme.fontWeightHeavy,
    color: lightTheme.colorAccent,
  },
  subtitle: {
    fontSize: lightTheme.fontSizeMd,
    color: lightTheme.colorTextSecondary,
  },
});
