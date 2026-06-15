import React from 'react';
import { View, Text, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { Size } from '../../types';
import { styles } from './QuantitySelector.styles';

export interface QuantitySelectorProps {
  value: number;
  min?: number;
  max?: number;
  size?: Size;
  onChange: (value: number) => void;
  style?: StyleProp<ViewStyle>;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  value,
  min = 1,
  max = 99,
  size = 'md',
  onChange,
  style,
}) => (
  <View style={[styles.container, size === 'sm' && styles.sm, size === 'lg' && styles.lg, style]}>
    <TouchableOpacity
      style={[styles.button, value <= min && styles.buttonDisabled]}
      onPress={() => value > min && onChange(value - 1)}
      disabled={value <= min}
    >
      <Text style={styles.buttonText}>−</Text>
    </TouchableOpacity>
    <Text style={styles.value}>{value}</Text>
    <TouchableOpacity
      style={[styles.button, value >= max && styles.buttonDisabled]}
      onPress={() => value < max && onChange(value + 1)}
      disabled={value >= max}
    >
      <Text style={styles.buttonText}>+</Text>
    </TouchableOpacity>
  </View>
);
