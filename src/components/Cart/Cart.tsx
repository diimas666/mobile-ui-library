import React from 'react';
import { View, Text, FlatList, StyleProp, ViewStyle } from 'react-native';
import { CartItemData } from '../../types';
import { cartItems as defaultCartItems } from '../../mocks/cart';
import { CartItem } from '../CartItem';
import { Button } from '../Button';
import { EmptyState } from '../EmptyState';
import { styles } from './Cart.styles';

export interface CartProps {
  items?: CartItemData[];
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
  onCheckout?: () => void;
  style?: StyleProp<ViewStyle>;
}

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;

export const Cart: React.FC<CartProps> = ({
  items = defaultCartItems,
  onQuantityChange,
  onRemove,
  onCheckout,
  style,
}) => {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <EmptyState
        icon="🛒"
        title="Корзина пуста"
        description="Добавьте товары из каталога"
        actionLabel="В каталог"
        onAction={onCheckout}
      />
    );
  }

  return (
    <View style={[styles.container, style]}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onQuantityChange={onQuantityChange}
            onRemove={onRemove}
          />
        )}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Итого:</Text>
          <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        </View>
        <Button title="Оформить заказ" fullWidth onPress={onCheckout} />
      </View>
    </View>
  );
};
