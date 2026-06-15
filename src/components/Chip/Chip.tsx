import React from 'react';
import { TouchableOpacity, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { styles } from './Chip.styles';

export interface ChipProps {
  label: string;
  active?: boolean;
  outline?: boolean;
  onPress?: () => void;
  onClose?: () => void;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  active = false,
  outline = false,
  onPress,
  onClose,
  icon,
  style,
  textStyle,
}) => (
  <TouchableOpacity
    style={[styles.chip, active && styles.chipActive, outline && styles.chipOutline, style]}
    onPress={onPress}
    disabled={!onPress}
    activeOpacity={0.7}
  >
    {icon}
    <Text style={[styles.text, active && styles.textActive, textStyle]}>{label}</Text>
    {onClose && (
      <TouchableOpacity onPress={onClose}>
        <Text style={styles.close}>✕</Text>
      </TouchableOpacity>
    )}
  </TouchableOpacity>
);
