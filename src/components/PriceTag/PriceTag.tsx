import React from 'react';
import { View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Size } from '../../types';
import { styles } from './PriceTag.styles';

export interface PriceTagProps {
  price: number;
  oldPrice?: number;
  size?: Size;
  currency?: string;
  style?: StyleProp<ViewStyle>;
  priceStyle?: StyleProp<TextStyle>;
}

export const PriceTag: React.FC<PriceTagProps> = ({
  price,
  oldPrice,
  size = 'md',
  currency = '₽',
  style,
  priceStyle,
}) => {
  const discount = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.price, size === 'sm' && styles.priceSm, size === 'lg' && styles.priceLg, priceStyle]}>
        {price.toLocaleString('ru-RU')} {currency}
      </Text>
      {oldPrice && <Text style={styles.oldPrice}>{oldPrice.toLocaleString('ru-RU')} {currency}</Text>}
      {discount > 0 && <Text style={styles.discount}>−{discount}%</Text>}
    </View>
  );
};
