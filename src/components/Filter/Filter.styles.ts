import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { paddingVertical: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16 },
  chips: { flex: 1, flexDirection: 'row', gap: 8 },
  chipScroll: { flexGrow: 0 },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.gray200,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  filterButtonActive: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
  filterIcon: { fontSize: 16 },
  filterText: { fontSize: 14, fontWeight: '600', color: colors.gray700 },
  filterTextActive: { color: colors.primary },
  badge: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: '700' },
  sortButton: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.gray200,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  sortText: { fontSize: 16 },
});
