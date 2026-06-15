import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  price: { fontSize: 18, fontWeight: '700', color: colors.gray900 },
  priceSm: { fontSize: 14 },
  priceLg: { fontSize: 24 },
  oldPrice: { fontSize: 14, color: colors.gray400, textDecorationLine: 'line-through' },
  discount: { fontSize: 12, color: colors.success, fontWeight: '600' },
});
