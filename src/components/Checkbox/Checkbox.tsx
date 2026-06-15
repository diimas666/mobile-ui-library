import React from 'react';
import { TouchableOpacity, View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { styles } from './Checkbox.styles';

export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked = false,
  disabled = false,
  onChange,
  style,
  labelStyle,
}) => (
  <TouchableOpacity
    style={[styles.container, style]}
    onPress={() => !disabled && onChange?.(!checked)}
    disabled={disabled}
    activeOpacity={0.7}
  >
    <View style={[styles.box, checked && styles.boxChecked, disabled && styles.boxDisabled]}>
      {checked && <Text style={styles.checkmark}>✓</Text>}
    </View>
    {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
  </TouchableOpacity>
);
