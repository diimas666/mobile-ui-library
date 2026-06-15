import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  group: { marginBottom: 24 },
  groupTitle: { fontSize: 16, fontWeight: '600', color: colors.gray900, marginBottom: 12 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    marginTop: 8,
  },
  switchLabel: { fontSize: 16, color: colors.gray700 },
  footerButtons: { flex: 1 },
});
