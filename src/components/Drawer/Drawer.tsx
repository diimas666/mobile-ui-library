import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  TouchableWithoutFeedback,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { styles } from './Drawer.styles';

export interface DrawerItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

export interface DrawerProps {
  visible: boolean;
  items: DrawerItem[];
  activeId?: string;
  title?: string;
  subtitle?: string;
  onClose: () => void;
  onItemPress: (item: DrawerItem) => void;
  footer?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  itemTextStyle?: StyleProp<TextStyle>;
}

export const Drawer: React.FC<DrawerProps> = ({
  visible,
  items,
  activeId,
  title = 'Меню',
  subtitle,
  onClose,
  onItemPress,
  footer,
  style,
  itemStyle,
  itemTextStyle,
}) => {
  const slideAnim = useRef(new Animated.Value(-300)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: -300, duration: 200, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [visible, slideAnim, fadeAnim]);

  if (!visible) return null;

  return (
    <View style={StyleSheet.absoluteFill}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.overlay, { opacity: fadeAnim }]} />
      </TouchableWithoutFeedback>
      <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }, style]}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{title}</Text>
          {subtitle && <Text style={styles.headerSubtitle}>{subtitle}</Text>}
        </View>
        <View style={styles.menu}>
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuItem, isActive && styles.menuItemActive, itemStyle]}
                onPress={() => onItemPress(item)}
              >
                {item.icon}
                <Text
                  style={[
                    styles.menuItemText,
                    isActive && styles.menuItemTextActive,
                    itemTextStyle,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {footer && <View style={styles.footer}>{footer}</View>}
      </Animated.View>
    </View>
  );
};
