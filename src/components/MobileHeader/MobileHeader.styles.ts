import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.white,
    minHeight: 60,
    gap: 12,
  },
  logo: { fontSize: 20, fontWeight: '700', color: colors.primary },
  searchWrapper: { flex: 1 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  actionButton: { padding: 4, position: 'relative' },
  actionText: { fontSize: 22 },
  badge: {
    position: 'absolute',
    top: -2,
    right: -4,
    backgroundColor: colors.error,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '700' },
});
