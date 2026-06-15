import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modal: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  title: { fontSize: 20, fontWeight: '700', color: colors.gray900, marginBottom: 8 },
  content: { fontSize: 16, color: colors.gray600, marginBottom: 20, lineHeight: 24 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  closeButton: { position: 'absolute', top: 12, right: 12, padding: 8 },
  closeText: { fontSize: 20, color: colors.gray400 },
});
