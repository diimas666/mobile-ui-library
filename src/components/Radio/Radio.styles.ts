import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  outer: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.gray300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerSelected: { borderColor: colors.primary },
  inner: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.primary },
  label: { fontSize: 16, color: colors.gray700, flex: 1 },
});
