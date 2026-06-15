import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '500', color: colors.gray700, marginBottom: 6 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.gray300,
    borderRadius: 12,
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    minHeight: 48,
  },
  inputWrapperFocused: { borderColor: colors.primary },
  inputWrapperError: { borderColor: colors.error },
  inputWrapperDisabled: { backgroundColor: colors.gray100, opacity: 0.7 },
  input: { flex: 1, fontSize: 16, color: colors.gray900, paddingVertical: 12 },
  iconLeft: { marginRight: 10 },
  iconRight: { marginLeft: 10 },
  error: { fontSize: 12, color: colors.error, marginTop: 4 },
  hint: { fontSize: 12, color: colors.gray500, marginTop: 4 },
});
