import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  button: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: { opacity: 0.4 },
  buttonText: { fontSize: 20, fontWeight: '600', color: colors.gray700 },
  value: { fontSize: 18, fontWeight: '600', minWidth: 32, textAlign: 'center' },
  sm: { transform: [{ scale: 0.85 }] },
  lg: { transform: [{ scale: 1.15 }] },
});
