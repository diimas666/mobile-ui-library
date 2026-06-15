import React from 'react';
import { View, Text, StyleProp, ViewStyle } from 'react-native';
import { OrderSummaryData } from '../../types';
import { orderSummary as defaultSummary } from '../../mocks/cart';
import { styles } from './OrderSummary.styles';

export interface OrderSummaryProps {
  data?: OrderSummaryData;
  style?: StyleProp<ViewStyle>;
}

const formatPrice = (price: number) => `${price.toLocaleString('ru-RU')} ₽`;

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  data = defaultSummary,
  style,
}) => (
  <View style={[styles.container, style]}>
    <View style={styles.row}>
      <Text style={styles.label}>Товары</Text>
      <Text style={styles.value}>{formatPrice(data.subtotal)}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.label}>Доставка</Text>
      <Text style={styles.value}>{data.delivery === 0 ? 'Бесплатно' : formatPrice(data.delivery)}</Text>
    </View>
    {data.discount > 0 && (
      <View style={styles.row}>
        <Text style={styles.label}>Скидка</Text>
        <Text style={[styles.value, styles.discount]}>−{formatPrice(data.discount)}</Text>
      </View>
    )}
    <View style={styles.divider} />
    <View style={styles.totalRow}>
      <Text style={styles.totalLabel}>Итого</Text>
      <Text style={styles.totalValue}>{formatPrice(data.total)}</Text>
    </View>
  </View>
);
