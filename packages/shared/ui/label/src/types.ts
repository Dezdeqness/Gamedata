import type { TextProps } from '@gamedata/text';

export interface LabelProps extends Omit<TextProps, 'variant'> {
  required?: boolean;
}
