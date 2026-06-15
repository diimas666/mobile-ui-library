import React from 'react';
import { View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Size } from '../../types';
import { styles } from './Badge.styles';

type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error';

export interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: Size;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const variantMap: Record<BadgeVariant, { bg: object; text: object }> = {
  primary: { bg: styles.primary, text: styles.textPrimary },
  secondary: { bg: styles.secondary, text: styles.textSecondary },
  success: { bg: styles.success, text: styles.textSuccess },
  warning: { bg: styles.warning, text: styles.textWarning },
  error: { bg: styles.error, text: styles.textError },
};

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  style,
  textStyle,
}) => (
  <View style={[styles.badge, variantMap[variant].bg, size === 'sm' && styles.sm, size === 'lg' && styles.lg, style]}>
    <Text style={[styles.text, variantMap[variant].text, textStyle]}>{label}</Text>
  </View>
);
