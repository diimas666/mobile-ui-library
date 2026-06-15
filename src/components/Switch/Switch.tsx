import React from 'react';
import { TouchableOpacity, View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { styles } from './Switch.styles';

export interface SwitchProps {
  label?: string;
  value?: boolean;
  disabled?: boolean;
  onValueChange?: (value: boolean) => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export const Switch: React.FC<SwitchProps> = ({
  label,
  value = false,
  disabled = false,
  onValueChange,
  style,
  labelStyle,
}) => (
  <TouchableOpacity
    style={[styles.container, style]}
    onPress={() => !disabled && onValueChange?.(!value)}
    disabled={disabled}
    activeOpacity={0.8}
  >
    {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
    <View style={[styles.track, value && styles.trackActive, disabled && styles.trackDisabled]}>
      <View style={[styles.thumb, value && styles.thumbActive]} />
    </View>
  </TouchableOpacity>
);
