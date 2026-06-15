import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  step: { flex: 1, alignItems: 'center' },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.gray200,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  circleActive: { backgroundColor: colors.primary },
  circleCompleted: { backgroundColor: colors.success },
  circleText: { fontSize: 14, fontWeight: '600', color: colors.gray500 },
  circleTextActive: { color: colors.white },
  label: { fontSize: 11, color: colors.gray500, textAlign: 'center' },
  labelActive: { color: colors.primary, fontWeight: '600' },
  line: { flex: 1, height: 2, backgroundColor: colors.gray200, marginTop: -20 },
  lineCompleted: { backgroundColor: colors.success },
});
