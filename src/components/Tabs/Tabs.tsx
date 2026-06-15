import React from 'react';
import { View, Text, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { TabItem } from '../../types';
import { styles } from './Tabs.styles';

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  style?: StyleProp<ViewStyle>;
  tabStyle?: StyleProp<ViewStyle>;
  tabTextStyle?: StyleProp<TextStyle>;
  activeTabStyle?: StyleProp<ViewStyle>;
  activeTabTextStyle?: StyleProp<TextStyle>;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  activeId,
  onChange,
  style,
  tabStyle,
  tabTextStyle,
  activeTabStyle,
  activeTabTextStyle,
}) => (
  <View style={[styles.container, style]}>
    {items.map((item) => {
      const isActive = item.id === activeId;
      return (
        <TouchableOpacity
          key={item.id}
          style={[styles.tab, isActive && styles.tabActive, tabStyle, isActive && activeTabStyle]}
          onPress={() => onChange(item.id)}
        >
          {item.icon}
          <Text
            style={[
              styles.tabText,
              isActive && styles.tabTextActive,
              tabTextStyle,
              isActive && activeTabTextStyle,
            ]}
          >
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
