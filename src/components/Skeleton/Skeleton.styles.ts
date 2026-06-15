import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  skeleton: { backgroundColor: colors.gray200, borderRadius: 8 },
  text: { height: 14, marginBottom: 8 },
  title: { height: 20, width: '60%', marginBottom: 12 },
  avatar: { borderRadius: 999 },
  card: { height: 120, borderRadius: 16, marginBottom: 12 },
});
