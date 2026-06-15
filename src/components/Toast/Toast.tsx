import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleProp, ViewStyle } from 'react-native';
import { styles } from './Toast.styles';

type ToastVariant = 'default' | 'success' | 'error' | 'warning';

export interface ToastProps {
  visible: boolean;
  message: string;
  variant?: ToastVariant;
  duration?: number;
  onHide?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const Toast: React.FC<ToastProps> = ({
  visible,
  message,
  variant = 'default',
  duration = 3000,
  onHide,
  style,
}) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      const timer = setTimeout(() => {
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => onHide?.());
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, opacity, onHide]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.toast,
        variant === 'success' && styles.success,
        variant === 'error' && styles.error,
        variant === 'warning' && styles.warning,
        { opacity },
        style,
      ]}
    >
      <Text style={styles.message}>{message}</Text>
    </Animated.View>
  );
};
