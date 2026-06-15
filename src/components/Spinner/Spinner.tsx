import React from 'react';
import { View, ActivityIndicator, StyleProp, ViewStyle } from 'react-native';
import { Size } from '../../types';
import { colors } from '../../theme';
import { styles } from './Spinner.styles';

export interface SpinnerProps {
  size?: Size;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = colors.primary,
  style,
}) => (
  <View style={[styles.container, size === 'sm' && styles.sm, size === 'lg' && styles.lg, style]}>
    <ActivityIndicator size={size === 'sm' ? 'small' : 'large'} color={color} />
  </View>
);
