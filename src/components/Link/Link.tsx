import React from 'react';
import { TouchableOpacity, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Size } from '../../types';
import { styles } from './Link.styles';

export interface LinkProps {
  title: string;
  onPress?: () => void;
  href?: string;
  size?: Size;
  underline?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Link: React.FC<LinkProps> = ({
  title,
  onPress,
  size = 'md',
  underline = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  style,
  textStyle,
}) => (
  <TouchableOpacity
    style={[styles.link, disabled && styles.disabled, style]}
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.6}
  >
    {icon && iconPosition === 'left' && icon}
    <Text
      style={[
        styles.text,
        size === 'sm' && styles.textSm,
        size === 'lg' && styles.textLg,
        underline && styles.underline,
        textStyle,
      ]}
    >
      {title}
    </Text>
    {icon && iconPosition === 'right' && icon}
  </TouchableOpacity>
);
