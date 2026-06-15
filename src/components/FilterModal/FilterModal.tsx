import React, { useState, useEffect } from 'react';
import { View, Text, StyleProp, ViewStyle } from 'react-native';
import { BottomSheet } from '../BottomSheet';
import { Chip } from '../Chip';
import { Button } from '../Button';
import { Switch } from '../Switch';
import { FilterGroup, FilterValues } from '../../types';
import { filterGroups as defaultFilterGroups } from '../../mocks/filters';
import { styles } from './FilterModal.styles';

export interface FilterModalProps {
  visible: boolean;
  groups?: FilterGroup[];
  values?: FilterValues;
  inStockOnly?: boolean;
  onClose: () => void;
  onApply: (values: FilterValues, inStockOnly: boolean) => void;
  onReset?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  groups = defaultFilterGroups,
  values: initialValues = {},
  inStockOnly: initialInStock = false,
  onClose,
  onApply,
  onReset,
  style,
}) => {
  const [values, setValues] = useState<FilterValues>(initialValues);
  const [inStockOnly, setInStockOnly] = useState(initialInStock);

  useEffect(() => {
    if (visible) {
      setValues(initialValues);
      setInStockOnly(initialInStock);
    }
  }, [visible, initialValues, initialInStock]);

  const toggleOption = (group: FilterGroup, optionId: string) => {
    setValues((prev) => {
      const current = prev[group.id] ?? [];
      if (group.multiSelect) {
        const next = current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId];
        return { ...prev, [group.id]: next };
      }
      return { ...prev, [group.id]: current.includes(optionId) ? [] : [optionId] };
    });
  };

  const handleReset = () => {
    setValues({});
    setInStockOnly(false);
    onReset?.();
  };

  const handleApply = () => {
    onApply(values, inStockOnly);
    onClose();
  };

  return (
    <BottomSheet
      visible={visible}
      title="Фильтры"
      onClose={onClose}
      style={style}
      footer={
        <>
          <View style={styles.footerButtons}>
            <Button title="Сбросить" variant="outline" fullWidth onPress={handleReset} />
          </View>
          <View style={styles.footerButtons}>
            <Button title="Применить" fullWidth onPress={handleApply} />
          </View>
        </>
      }
    >
      {groups.map((group) => (
        <View key={group.id} style={styles.group}>
          <Text style={styles.groupTitle}>{group.title}</Text>
          <View style={styles.options}>
            {group.options.map((option) => (
              <Chip
                key={option.id}
                label={option.label}
                active={(values[group.id] ?? []).includes(option.id)}
                onPress={() => toggleOption(group, option.id)}
              />
            ))}
          </View>
        </View>
      ))}
      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Только в наличии</Text>
        <Switch value={inStockOnly} onValueChange={setInStockOnly} />
      </View>
    </BottomSheet>
  );
};
