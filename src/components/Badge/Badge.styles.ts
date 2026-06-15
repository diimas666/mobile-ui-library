import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  sm: { paddingHorizontal: 8, paddingVertical: 2 },
  md: {},
  lg: { paddingHorizontal: 14, paddingVertical: 6 },
  primary: { backgroundColor: colors.primaryLight },
  secondary: { backgroundColor: '#EDE9FE' },
  success: { backgroundColor: '#DCFCE7' },
  warning: { backgroundColor: '#FEF3C7' },
  error: { backgroundColor: '#FEE2E2' },
  text: { fontSize: 12, fontWeight: '600' },
  textPrimary: { color: colors.primary },
  textSecondary: { color: colors.secondary },
  textSuccess: { color: colors.success },
  textWarning: { color: colors.warning },
  textError: { color: colors.error },
});
