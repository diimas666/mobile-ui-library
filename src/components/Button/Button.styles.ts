import { StyleSheet } from 'react-native';
import { colors } from '../../theme';
import { Size, Variant } from '../../types';

export const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    gap: 8,
  },
  sm: { paddingVertical: 8, paddingHorizontal: 16, minHeight: 36 },
  md: { paddingVertical: 12, paddingHorizontal: 20, minHeight: 44 },
  lg: { paddingVertical: 16, paddingHorizontal: 24, minHeight: 52 },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.secondary },
  outline: {
    backgroundColor: colors.transparent,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  ghost: { backgroundColor: colors.transparent },
  danger: { backgroundColor: colors.error },
  disabled: { opacity: 0.5 },
  fullWidth: { width: '100%' },
  text: { fontSize: 16, fontWeight: '600' },
  textSm: { fontSize: 14 },
  textLg: { fontSize: 18 },
  textPrimary: { color: colors.white },
  textOutline: { color: colors.primary },
  textGhost: { color: colors.primary },
  textDanger: { color: colors.white },
  iconLeft: { marginRight: 4 },
  iconRight: { marginLeft: 4 },
});

export const variantStyles: Record<Variant, { button: object; text: object }> = {
  primary: { button: styles.primary, text: styles.textPrimary },
  secondary: { button: styles.secondary, text: styles.textPrimary },
  outline: { button: styles.outline, text: styles.textOutline },
  ghost: { button: styles.ghost, text: styles.textGhost },
  danger: { button: styles.danger, text: styles.textDanger },
};

export const sizeStyles: Record<Size, { button: object; text: object }> = {
  sm: { button: styles.sm, text: styles.textSm },
  md: { button: styles.md, text: {} },
  lg: { button: styles.lg, text: styles.textLg },
};
