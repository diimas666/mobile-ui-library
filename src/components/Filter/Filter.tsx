import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleProp, ViewStyle } from 'react-native';
import { Chip } from '../Chip';
import { quickFilters as defaultQuickFilters } from '../../mocks/filters';
import { styles } from './Filter.styles';

export interface QuickFilter {
  id: string;
  label: string;
}

export interface FilterProps {
  quickFilters?: QuickFilter[];
  activeQuickFilters?: string[];
  activeFiltersCount?: number;
  onQuickFilterToggle?: (id: string) => void;
  onOpenFilters?: () => void;
  onOpenSort?: () => void;
  showSort?: boolean;
  style?: StyleProp<ViewStyle>;
  chipsStyle?: StyleProp<ViewStyle>;
}

export const Filter: React.FC<FilterProps> = ({
  quickFilters = defaultQuickFilters,
  activeQuickFilters = [],
  activeFiltersCount = 0,
  onQuickFilterToggle,
  onOpenFilters,
  onOpenSort,
  showSort = true,
  style,
  chipsStyle,
}) => (
  <View style={[styles.container, style]}>
    <View style={styles.row}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={[styles.chips, chipsStyle]}
      >
        {quickFilters.map((item) => (
          <Chip
            key={item.id}
            label={item.label}
            active={activeQuickFilters.includes(item.id)}
            onPress={() => onQuickFilterToggle?.(item.id)}
          />
        ))}
      </ScrollView>
      {showSort && (
        <TouchableOpacity style={styles.sortButton} onPress={onOpenSort} activeOpacity={0.7}>
          <Text style={styles.sortText}>⇅</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity
        style={[styles.filterButton, activeFiltersCount > 0 && styles.filterButtonActive]}
        onPress={onOpenFilters}
        activeOpacity={0.7}
      >
        <Text style={styles.filterIcon}>⚙</Text>
        <Text style={[styles.filterText, activeFiltersCount > 0 && styles.filterTextActive]}>
          Фильтры
        </Text>
        {activeFiltersCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{activeFiltersCount}</Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  </View>
);
