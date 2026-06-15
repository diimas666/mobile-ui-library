import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  optionLast: { borderBottomWidth: 0 },
  label: { fontSize: 16, color: colors.gray700 },
  labelActive: { color: colors.primary, fontWeight: '600' },
  check: { fontSize: 18, color: colors.primary, fontWeight: '700' },
});
