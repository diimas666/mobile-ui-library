import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: 32 },
  icon: { fontSize: 48, marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '600', color: colors.gray900, textAlign: 'center', marginBottom: 8 },
  description: { fontSize: 14, color: colors.gray500, textAlign: 'center', lineHeight: 22 },
  action: { marginTop: 20 },
});
