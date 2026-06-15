import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12 },
  image: { width: 72, height: 72, borderRadius: 12, backgroundColor: colors.gray100 },
  content: { flex: 1 },
  title: { fontSize: 14, fontWeight: '500', color: colors.gray900, marginBottom: 4 },
  price: { fontSize: 16, fontWeight: '700', color: colors.gray900 },
  quantity: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyButtonText: { fontSize: 18, color: colors.gray700, fontWeight: '600' },
  qtyValue: { fontSize: 16, fontWeight: '600', minWidth: 24, textAlign: 'center' },
  remove: { padding: 4 },
  removeText: { fontSize: 18, color: colors.error },
});
