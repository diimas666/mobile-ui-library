import React from 'react';
import { View, Text, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { SearchInput } from '../SearchInput';
import { styles } from './MobileHeader.styles';

export interface MobileHeaderProps {
  logo?: string;
  searchValue?: string;
  onSearchChange?: (text: string) => void;
  onSearchSubmit?: (text: string) => void;
  cartCount?: number;
  onCartPress?: () => void;
  onMenuPress?: () => void;
  showSearch?: boolean;
  leftAction?: React.ReactNode;
  rightActions?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
  logo = 'Shop',
  searchValue = '',
  onSearchChange,
  onSearchSubmit,
  cartCount = 0,
  onCartPress,
  onMenuPress,
  showSearch = true,
  leftAction,
  rightActions,
  style,
}) => (
  <View style={[styles.header, style]}>
    {leftAction ?? (
      <TouchableOpacity onPress={onMenuPress}>
        <Text style={styles.actionText}>☰</Text>
      </TouchableOpacity>
    )}
    {!showSearch && <Text style={styles.logo}>{logo}</Text>}
    {showSearch && (
      <View style={styles.searchWrapper}>
        <SearchInput
          value={searchValue}
          onChangeText={onSearchChange}
          onSubmit={onSearchSubmit}
          placeholder="Поиск товаров..."
          containerStyle={{ marginBottom: 0 }}
        />
      </View>
    )}
    <View style={styles.actions}>
      {rightActions ?? (
        <TouchableOpacity style={styles.actionButton} onPress={onCartPress}>
          <Text style={styles.actionText}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount > 99 ? '99+' : cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      )}
    </View>
  </View>
);
