import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
    minHeight: 56,
  },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  center: { flex: 2, alignItems: 'center' },
  right: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', flex: 1, gap: 8 },
  title: { fontSize: 18, fontWeight: '600', color: colors.gray900 },
  subtitle: { fontSize: 12, color: colors.gray500, marginTop: 2 },
  backButton: { padding: 4, marginRight: 8 },
  backText: { fontSize: 24, color: colors.gray700 },
});
