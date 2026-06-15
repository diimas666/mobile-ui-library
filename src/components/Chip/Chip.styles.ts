import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 6,
    backgroundColor: colors.gray100,
  },
  chipActive: { backgroundColor: colors.primary },
  chipOutline: { backgroundColor: colors.transparent, borderWidth: 1.5, borderColor: colors.gray300 },
  text: { fontSize: 14, fontWeight: '500', color: colors.gray700 },
  textActive: { color: colors.white },
  close: { fontSize: 14, color: colors.gray500, marginLeft: 4 },
});
