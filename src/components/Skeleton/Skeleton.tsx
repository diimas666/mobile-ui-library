import React, { useEffect, useRef } from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';
import { styles } from './Skeleton.styles';

export interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  variant?: 'text' | 'title' | 'avatar' | 'card' | 'custom';
  style?: StyleProp<ViewStyle>;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height,
  borderRadius,
  variant = 'text',
  style,
}) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  const variantStyle = {
    text: styles.text,
    title: styles.title,
    avatar: [styles.avatar, { width: 48, height: 48 }],
    card: styles.card,
    custom: {},
  }[variant];

  return (
    <Animated.View
      style={[
        styles.skeleton,
        variantStyle,
        { width: width as number | `${number}%` | 'auto', height, borderRadius, opacity },
        style,
      ]}
    />
  );
};
