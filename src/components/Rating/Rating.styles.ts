import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  star: { fontSize: 16, color: colors.gray300 },
  starFilled: { color: colors.warning },
  starHalf: { color: colors.warning },
  count: { fontSize: 13, color: colors.gray500, marginLeft: 4 },
});
