import { TextStyle } from 'react-native';
import { colors } from './colors';

export const typography = {
  h1: { fontSize: 28, fontWeight: '700', color: colors.gray900 } as TextStyle,
  h2: { fontSize: 24, fontWeight: '700', color: colors.gray900 } as TextStyle,
  h3: { fontSize: 20, fontWeight: '600', color: colors.gray900 } as TextStyle,
  h4: { fontSize: 18, fontWeight: '600', color: colors.gray900 } as TextStyle,
  body: { fontSize: 16, fontWeight: '400', color: colors.gray700 } as TextStyle,
  bodySmall: { fontSize: 14, fontWeight: '400', color: colors.gray600 } as TextStyle,
  caption: { fontSize: 12, fontWeight: '400', color: colors.gray500 } as TextStyle,
  label: { fontSize: 14, fontWeight: '500', color: colors.gray700 } as TextStyle,
  button: { fontSize: 16, fontWeight: '600', color: colors.white } as TextStyle,
} as const;
