import { View, Text, StyleSheet } from 'react-native';
import { lightTheme } from '@receptus/tokens';

export default function Root() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Receptus</Text>
      <Text style={styles.subtitle}>Готовим по шагам 🍳</Text>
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
