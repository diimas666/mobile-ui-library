import React, { useState } from 'react';
import { View, Text, ScrollView, StyleProp, ViewStyle } from 'react-native';
import { Input } from '../Input';
import { Button } from '../Button';
import { OrderSummary } from '../OrderSummary';
import { orderSummary as defaultSummary } from '../../mocks/cart';
import { OrderSummaryData } from '../../types';
import { styles } from './Checkout.styles';

export interface CheckoutProps {
  summary?: OrderSummaryData;
  onSubmit?: (data: CheckoutFormData) => void;
  style?: StyleProp<ViewStyle>;
}

export interface CheckoutFormData {
  name: string;
  phone: string;
  address: string;
  comment?: string;
}

export const Checkout: React.FC<CheckoutProps> = ({
  summary = defaultSummary,
  onSubmit,
  style,
}) => {
  const [form, setForm] = useState<CheckoutFormData>({
    name: '',
    phone: '',
    address: '',
    comment: '',
  });

  const update = (key: keyof CheckoutFormData, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <View style={[styles.container, style]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Контактные данные</Text>
          <Input label="Имя" value={form.name} onChangeText={(v) => update('name', v)} placeholder="Иван Иванов" />
          <Input label="Телефон" value={form.phone} onChangeText={(v) => update('phone', v)} placeholder="+7 (999) 000-00-00" keyboardType="phone-pad" />
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Адрес доставки</Text>
          <Input label="Адрес" value={form.address} onChangeText={(v) => update('address', v)} placeholder="Город, улица, дом, квартира" />
          <Input label="Комментарий" value={form.comment} onChangeText={(v) => update('comment', v)} placeholder="Домофон, подъезд..." multiline />
        </View>
        <OrderSummary data={summary} />
      </ScrollView>
      <View style={styles.footer}>
        <Button title={`Оплатить ${summary.total.toLocaleString('ru-RU')} ₽`} fullWidth onPress={() => onSubmit?.(form)} />
      </View>
    </View>
  );
};
