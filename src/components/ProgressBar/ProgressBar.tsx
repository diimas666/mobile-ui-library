import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { Size } from '../../types';
import { styles } from './ProgressBar.styles';

export interface ProgressBarProps {
  progress: number;
  size?: Size;
  color?: string;
  style?: StyleProp<ViewStyle>;
  fillStyle?: StyleProp<ViewStyle>;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  size = 'md',
  color,
  style,
  fillStyle,
}) => (
  <View style={[styles.track, size === 'sm' && styles.sm, size === 'lg' && styles.lg, style]}>
    <View
      style={[
        styles.fill,
        { width: `${Math.min(100, Math.max(0, progress))}%` },
        color ? { backgroundColor: color } : undefined,
        fillStyle,
      ]}
    />
  </View>
);
