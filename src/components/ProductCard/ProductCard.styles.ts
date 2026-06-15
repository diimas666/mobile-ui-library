import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  card: { width: 160, backgroundColor: colors.white, borderRadius: 16, overflow: 'hidden' },
  image: { width: '100%', height: 160, backgroundColor: colors.gray100 },
  content: { padding: 12 },
  title: { fontSize: 14, fontWeight: '500', color: colors.gray900, marginBottom: 4 },
  description: { fontSize: 12, color: colors.gray500, marginBottom: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  price: { fontSize: 16, fontWeight: '700', color: colors.gray900 },
  oldPrice: { fontSize: 13, color: colors.gray400, textDecorationLine: 'line-through' },
  rating: { fontSize: 12, color: colors.warning, marginTop: 4 },
  outOfStock: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.error,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  outOfStockText: { color: colors.white, fontSize: 10, fontWeight: '600' },
});
