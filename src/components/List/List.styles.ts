import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    gap: 12,
  },
  left: {},
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: '500', color: colors.gray900 },
  subtitle: { fontSize: 14, color: colors.gray500, marginTop: 2 },
  right: {},
  separator: { height: 1, backgroundColor: colors.gray100 },
});
