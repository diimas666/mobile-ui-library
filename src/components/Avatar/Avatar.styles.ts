import { StyleSheet } from 'react-native';
import { colors } from '../../theme';

export const styles = StyleSheet.create({
  container: { position: 'relative' },
  image: { backgroundColor: colors.gray200 },
  sm: { width: 32, height: 32, borderRadius: 16 },
  md: { width: 48, height: 48, borderRadius: 24 },
  lg: { width: 64, height: 64, borderRadius: 32 },
  xl: { width: 96, height: 96, borderRadius: 48 },
  initials: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: { color: colors.white, fontWeight: '600' },
  initialsTextSm: { fontSize: 12 },
  initialsTextMd: { fontSize: 16 },
  initialsTextLg: { fontSize: 22 },
  initialsTextXl: { fontSize: 32 },
  online: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.white,
  },
});
