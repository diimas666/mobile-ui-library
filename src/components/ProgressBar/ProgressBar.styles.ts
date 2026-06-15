import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  track: { height: 6, backgroundColor: colors.gray200, borderRadius: 3, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
  sm: { height: 4 },
  lg: { height: 8 },
});
