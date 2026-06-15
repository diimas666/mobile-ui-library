import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleProp, ViewStyle } from 'react-native';
import { styles } from './PromoCode.styles';

export interface PromoCodeProps {
  onApply?: (code: string) => void;
  onRemove?: () => void;
  appliedCode?: string;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
}

export const PromoCode: React.FC<PromoCodeProps> = ({
  onApply,
  onRemove,
  appliedCode,
  placeholder = 'Промокод',
  style,
}) => {
  const [code, setCode] = useState('');

  if (appliedCode) {
    return (
      <View style={[styles.applied, style]}>
        <Text style={styles.appliedText}>✓ {appliedCode}</Text>
        <TouchableOpacity onPress={onRemove}>
          <Text style={styles.remove}>Удалить</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <TextInput
        style={styles.input}
        value={code}
        onChangeText={setCode}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        autoCapitalize="characters"
      />
      <TouchableOpacity style={styles.button} onPress={() => onApply?.(code)}>
        <Text style={styles.buttonText}>Применить</Text>
      </TouchableOpacity>
    </View>
  );
};
