import React from 'react';
import { TouchableOpacity, View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { styles } from './Radio.styles';

export interface RadioProps {
  label?: string;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

export const Radio: React.FC<RadioProps> = ({
  label,
  selected = false,
  disabled = false,
  onSelect,
  style,
  labelStyle,
}) => (
  <TouchableOpacity
    style={[styles.container, style]}
    onPress={onSelect}
    disabled={disabled}
    activeOpacity={0.7}
  >
    <View style={[styles.outer, selected && styles.outerSelected]}>
      {selected && <View style={styles.inner} />}
    </View>
    {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
  </TouchableOpacity>
);
