import { renderWithTheme, flattenStyle, screen } from '@gamedata/test-utils';
import { lightTheme, fontFamily } from '@gamedata/tokens';
import { Text } from '../index';

const styleOf = (text: string) => flattenStyle(screen.getByText(text));

describe('Text', () => {
  it('renders children', () => {
    renderWithTheme(<Text>Hello</Text>);
    expect(screen.getByText('Hello')).toBeTruthy();
  });

  it('defaults to body variant and primary color', () => {
    renderWithTheme(<Text>Body</Text>);
    const style = styleOf('Body');
    expect(style.fontFamily).toBe(fontFamily.bodyRegular);
    expect(style.color).toBe(lightTheme.colorTextPrimary);
  });

  it('size overrides the variant fontSize', () => {
    renderWithTheme(<Text size={40}>Large</Text>);
    expect(styleOf('Large').fontSize).toBe(40);
  });

  it('weight maps to fontWeight', () => {
    renderWithTheme(<Text weight="700">Bold</Text>);
    expect(styleOf('Bold').fontWeight).toBe('700');
  });

  it('italic maps to fontStyle', () => {
    renderWithTheme(<Text italic>Italic</Text>);
    expect(styleOf('Italic').fontStyle).toBe('italic');
  });

  it('underline maps to textDecorationLine', () => {
    renderWithTheme(<Text underline>Underline</Text>);
    expect(styleOf('Underline').textDecorationLine).toBe('underline');
  });

  it('align maps to textAlign', () => {
    renderWithTheme(<Text align="center">Center</Text>);
    expect(styleOf('Center').textAlign).toBe('center');
  });

  it('resolves a color role and passes a raw hex through', () => {
    renderWithTheme(<Text color="accent">Accent</Text>);
    expect(styleOf('Accent').color).toBe(lightTheme.colorAccent);

    renderWithTheme(<Text color="#123456">Hex</Text>);
    expect(styleOf('Hex').color).toBe('#123456');
  });

  it('external style overrides the computed override', () => {
    renderWithTheme(
      <Text color="accent" style={{ color: '#010203' }}>
        Overridden
      </Text>,
    );
    expect(styleOf('Overridden').color).toBe('#010203');
  });

  it('forwards remaining RNText props', () => {
    renderWithTheme(<Text testID="test">Prop</Text>);
    expect(screen.getByTestId('test')).toBeTruthy();
  });
});
