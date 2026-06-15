import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 20 },
  sm: { transform: [{ scale: 0.7 }] },
  md: {},
  lg: { transform: [{ scale: 1.3 }] },
});
