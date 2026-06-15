import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Product } from '../../types';
import { styles } from './ProductCard.styles';

export interface ProductCardProps {
  product: Product;
  onPress?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  priceStyle?: StyleProp<TextStyle>;
}

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onPress,
  style,
  titleStyle,
  priceStyle,
}) => (
  <TouchableOpacity
    style={[styles.card, style]}
    onPress={() => onPress?.(product)}
    activeOpacity={0.8}
  >
    <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
    {!product.inStock && (
      <View style={styles.outOfStock}>
        <Text style={styles.outOfStockText}>Нет в наличии</Text>
      </View>
    )}
    <View style={styles.content}>
      <Text style={[styles.title, titleStyle]} numberOfLines={2}>{product.title}</Text>
      <Text style={styles.description} numberOfLines={1}>{product.description}</Text>
      <View style={styles.priceRow}>
        <Text style={[styles.price, priceStyle]}>{formatPrice(product.price)}</Text>
        {product.oldPrice && (
          <Text style={styles.oldPrice}>{formatPrice(product.oldPrice)}</Text>
        )}
      </View>
      <Text style={styles.rating}>★ {product.rating}</Text>
    </View>
  </TouchableOpacity>
);
