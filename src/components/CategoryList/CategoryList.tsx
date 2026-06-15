import React from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Category } from '../../types';
import { categories as defaultCategories } from '../../mocks/products';
import { styles } from './CategoryList.styles';

export interface CategoryListProps {
  data?: Category[];
  onCategoryPress?: (category: Category) => void;
  style?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  data = defaultCategories,
  onCategoryPress,
  style,
  itemStyle,
  titleStyle,
}) => (
  <FlatList
    data={data}
    keyExtractor={(item) => item.id}
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={{ gap: 16, paddingHorizontal: 16 }}
    style={style}
    renderItem={({ item }) => (
      <TouchableOpacity
        style={[styles.item, itemStyle]}
        onPress={() => onCategoryPress?.(item)}
        activeOpacity={0.7}
      >
        {item.image ? (
          <Image source={{ uri: item.image }} style={styles.image} />
        ) : (
          item.icon
        )}
        <Text style={[styles.title, titleStyle]} numberOfLines={2}>{item.title}</Text>
      </TouchableOpacity>
    )}
  />
);
