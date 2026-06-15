import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  outlined: { borderWidth: 1, borderColor: colors.gray200, shadowOpacity: 0, elevation: 0 },
  flat: { shadowOpacity: 0, elevation: 0, backgroundColor: colors.gray50 },
});
