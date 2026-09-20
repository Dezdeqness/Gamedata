import { Text } from '@gamedata/text';
import type { LabelProps } from './types';

export * from './types';

export function Label({ required, color = 'secondary', children, ...rest }: LabelProps) {
  return (
    <Text variant="label" color={color} {...rest}>
      {children}
      {required ? ' *' : ''}
    </Text>
  );
}
