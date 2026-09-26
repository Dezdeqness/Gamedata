import { View } from 'react-native';
import { Input } from '@gamedata/input';
import { useTranslation } from '@gamedata/i18n';

interface GameSearchInputProps {
  value: string;
  onChangeText: (value: string) => void;
}

export function GameSearchInput({ value, onChangeText }: GameSearchInputProps) {
  const { t } = useTranslation();
  return (
    <View>
      <Input
        placeholder={t('games.search.hint')}
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
        returnKeyType="search"
      />
    </View>
  );
}
