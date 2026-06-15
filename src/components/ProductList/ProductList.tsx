import React from 'react';
import { FlatList, StyleProp, ViewStyle } from 'react-native';
import { Product } from '../../types';
import { products as defaultProducts } from '../../mocks/products';
import { ProductCard } from '../ProductCard';

export interface ProductListProps {
  data?: Product[];
  onProductPress?: (product: Product) => void;
  numColumns?: number;
  style?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
}

export const ProductList: React.FC<ProductListProps> = ({
  data = defaultProducts,
  onProductPress,
  numColumns = 2,
  style,
  itemStyle,
}) => (
  <FlatList
    data={data}
    keyExtractor={(item) => item.id}
    numColumns={numColumns}
    columnWrapperStyle={numColumns > 1 ? { gap: 12, paddingHorizontal: 16 } : undefined}
    contentContainerStyle={{ gap: 12, paddingVertical: 8 }}
    style={style}
    renderItem={({ item }) => (
      <ProductCard
        product={item}
        onPress={onProductPress}
        style={[{ flex: numColumns > 1 ? 1 : undefined }, itemStyle]}
      />
    )}
  />
);
