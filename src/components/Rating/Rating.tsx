import React from 'react';
import { View, Text, StyleProp, ViewStyle } from 'react-native';
import { styles } from './Rating.styles';

export interface RatingProps {
  value: number;
  max?: number;
  showCount?: boolean;
  count?: number;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export const Rating: React.FC<RatingProps> = ({
  value,
  max = 5,
  showCount = false,
  count,
  size = 16,
  style,
}) => (
  <View style={[styles.container, style]}>
    {Array.from({ length: max }, (_, i) => {
      const filled = i < Math.floor(value);
      const half = !filled && i < value;
      return (
        <Text
          key={i}
          style={[
            styles.star,
            { fontSize: size },
            filled && styles.starFilled,
            half && styles.starHalf,
          ]}
        >
          ★
        </Text>
      );
    })}
    {showCount && count != null && <Text style={styles.count}>({count})</Text>}
  </View>
);
