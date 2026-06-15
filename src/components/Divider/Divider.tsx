import React from 'react';
import { View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { styles } from './Divider.styles';

export interface DividerProps {
  text?: string;
  vertical?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Divider: React.FC<DividerProps> = ({ text, vertical = false, style, textStyle }) => {
  if (text) {
    return (
      <View style={[styles.withText, style]}>
        <View style={styles.line} />
        <Text style={[styles.text, textStyle]}>{text}</Text>
        <View style={styles.line} />
      </View>
    );
  }
  return <View style={[styles.divider, vertical && styles.vertical, style]} />;
};
