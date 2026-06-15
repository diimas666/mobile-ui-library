import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.gray300,
    borderRadius: 24,
    backgroundColor: colors.gray100,
    paddingHorizontal: 16,
    minHeight: 44,
  },
  inputWrapperFocused: { borderColor: colors.primary, backgroundColor: colors.white },
  input: { flex: 1, fontSize: 16, color: colors.gray900, paddingVertical: 10 },
  iconLeft: { marginRight: 10 },
  clearButton: { marginLeft: 8, padding: 4 },
  clearText: { fontSize: 18, color: colors.gray400 },
});
