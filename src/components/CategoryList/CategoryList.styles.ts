import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  item: { alignItems: 'center', width: 80, gap: 6 },
  image: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.gray100 },
  title: { fontSize: 12, color: colors.gray700, textAlign: 'center' },
});
