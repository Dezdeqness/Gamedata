import { renderWithTheme, flattenStyle, fireEvent, screen } from '@gamedata/test-utils';
import { lightTheme } from '@gamedata/tokens';
import { Input } from '../index';

const inputStyle = (placeholder: string) => flattenStyle(screen.getByPlaceholderText(placeholder));

describe('Input', () => {
  it('shows a danger border when invalid', () => {
    renderWithTheme(<Input placeholder="Search" invalid />);
    expect(inputStyle('Search').borderColor).toBe(lightTheme.colorDanger);
  });

  it('shows the default border when valid', () => {
    renderWithTheme(<Input placeholder="Search" />);
    expect(inputStyle('Search').borderColor).toBe(lightTheme.colorBorder);
  });

  it('calls onChangeText on input', () => {
    const onChangeText = jest.fn();
    renderWithTheme(<Input placeholder="Search" onChangeText={onChangeText} />);

    fireEvent.changeText(screen.getByPlaceholderText('Search'), 'Elden');

    expect(onChangeText).toHaveBeenCalledWith('Elden');
  });

  it('merges external style', () => {
    renderWithTheme(<Input placeholder="Search" style={{ borderColor: '#010203' }} />);
    expect(inputStyle('Search').borderColor).toBe('#010203');
  });

  it('uses placeholderTextColor from the theme', () => {
    renderWithTheme(<Input placeholder="Search" />);
    expect(screen.getByPlaceholderText('Search').props.placeholderTextColor).toBe(
      lightTheme.colorTextMuted,
    );
  });

  it('displays a controlled value', () => {
    renderWithTheme(<Input placeholder="Search" value="Elden Ring" onChangeText={() => {}} />);
    expect(screen.getByDisplayValue('Elden Ring')).toBeTruthy();
  });

  it('forwards remaining TextInput props', () => {
    renderWithTheme(<Input placeholder="Search" editable={false} />);
    expect(screen.getByPlaceholderText('Search').props.editable).toBe(false);
  });
});
