import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  link: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  text: { fontSize: 16, color: colors.primary, fontWeight: '500' },
  textSm: { fontSize: 14 },
  textLg: { fontSize: 18 },
  underline: { textDecorationLine: 'underline' },
  disabled: { opacity: 0.5 },
  iconLeft: { marginRight: 4 },
  iconRight: { marginLeft: 4 },
});
