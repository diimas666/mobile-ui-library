import React from 'react';
import { View, Text, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { BottomSheet } from '../BottomSheet';
import { SortOption } from '../../types';
import { sortOptions as defaultSortOptions } from '../../mocks/filters';
import { styles } from './SortModal.styles';

export interface SortModalProps {
  visible: boolean;
  options?: SortOption[];
  selectedId?: string;
  onClose: () => void;
  onSelect: (option: SortOption) => void;
  style?: StyleProp<ViewStyle>;
}

export const SortModal: React.FC<SortModalProps> = ({
  visible,
  options = defaultSortOptions,
  selectedId,
  onClose,
  onSelect,
  style,
}) => (
  <BottomSheet visible={visible} title="Сортировка" onClose={onClose} style={style} scrollable={false}>
    {options.map((option, index) => {
      const isActive = option.id === selectedId;
      return (
        <TouchableOpacity
          key={option.id}
          style={[styles.option, index === options.length - 1 && styles.optionLast]}
          onPress={() => {
            onSelect(option);
            onClose();
          }}
          activeOpacity={0.7}
        >
          <Text style={[styles.label, isActive && styles.labelActive]}>{option.label}</Text>
          {isActive && <Text style={styles.check}>✓</Text>}
        </TouchableOpacity>
      );
    })}
  </BottomSheet>
);
