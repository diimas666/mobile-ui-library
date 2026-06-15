import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { CartItemData } from '../../types';
import { styles } from './CartItem.styles';

export interface CartItemProps {
  item: CartItemData;
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
}

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onQuantityChange,
  onRemove,
  style,
  titleStyle,
}) => (
  <View style={[styles.container, style]}>
    <Image source={{ uri: item.product.image }} style={styles.image} />
    <View style={styles.content}>
      <Text style={[styles.title, titleStyle]} numberOfLines={2}>{item.product.title}</Text>
      <Text style={styles.price}>{formatPrice(item.product.price * item.quantity)}</Text>
      <View style={styles.quantity}>
        <TouchableOpacity
          style={styles.qtyButton}
          onPress={() => onQuantityChange?.(item.id, Math.max(1, item.quantity - 1))}
        >
          <Text style={styles.qtyButtonText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.qtyValue}>{item.quantity}</Text>
        <TouchableOpacity
          style={styles.qtyButton}
          onPress={() => onQuantityChange?.(item.id, item.quantity + 1)}
        >
          <Text style={styles.qtyButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
    <TouchableOpacity style={styles.remove} onPress={() => onRemove?.(item.id)}>
      <Text style={styles.removeText}>✕</Text>
    </TouchableOpacity>
  </View>
);
