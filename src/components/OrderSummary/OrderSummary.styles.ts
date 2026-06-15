import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { backgroundColor: colors.white, borderRadius: 16, padding: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { fontSize: 14, color: colors.gray600 },
  value: { fontSize: 14, color: colors.gray900, fontWeight: '500' },
  discount: { color: colors.success },
  divider: { height: 1, backgroundColor: colors.gray200, marginVertical: 12 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontSize: 16, fontWeight: '600', color: colors.gray900 },
  totalValue: { fontSize: 20, fontWeight: '700', color: colors.primary },
});
