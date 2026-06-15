import React from 'react';
import { View, Text, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { TabItem } from '../../types';
import { styles } from './BottomTabs.styles';

const defaultIcons: Record<string, string> = {
  home: '🏠',
  catalog: '📦',
  cart: '🛒',
  profile: '👤',
};

export interface BottomTabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  style?: StyleProp<ViewStyle>;
  tabStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  activeLabelStyle?: StyleProp<TextStyle>;
}

export const BottomTabs: React.FC<BottomTabsProps> = ({
  items,
  activeId,
  onChange,
  style,
  tabStyle,
  labelStyle,
  activeLabelStyle,
}) => (
  <View style={[styles.container, style]}>
    {items.map((item) => {
      const isActive = item.id === activeId;
      return (
        <TouchableOpacity
          key={item.id}
          style={[styles.tab, tabStyle]}
          onPress={() => onChange(item.id)}
          activeOpacity={0.7}
        >
          {item.icon ?? <Text style={styles.icon}>{defaultIcons[item.id] ?? '●'}</Text>}
          <Text style={[styles.label, isActive && styles.labelActive, labelStyle, isActive && activeLabelStyle]}>
            {item.label}
          </Text>
          {item.badge != null && item.badge > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.badge}</Text>
            </View>
          )}
        </TouchableOpacity>
      );
    })}
  </View>
);
