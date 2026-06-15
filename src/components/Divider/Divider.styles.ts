import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  divider: { height: 1, backgroundColor: colors.gray200 },
  vertical: { width: 1, height: '100%' },
  withText: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { flex: 1, height: 1, backgroundColor: colors.gray200 },
  text: { fontSize: 12, color: colors.gray400 },
});
