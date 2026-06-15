import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Variant, Size } from '../../types';
import { styles, variantStyles, sizeStyles } from './Button.styles';

export interface ButtonProps {
  title?: string;
  children?: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  disabled = false,
  loading = false,
  fullWidth = false,
  onPress,
  style,
  textStyle,
  containerStyle,
}) => {
  const content = children ?? title;
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        styles.base,
        variantStyles[variant].button,
        sizeStyles[size].button,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        containerStyle,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? '#2563EB' : '#FFF'} />
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          {typeof content === 'string' ? (
            <Text
              style={[
                styles.text,
                variantStyles[variant].text,
                sizeStyles[size].text,
                textStyle,
              ]}
            >
              {content}
            </Text>
          ) : (
            content
          )}
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </TouchableOpacity>
  );
};
