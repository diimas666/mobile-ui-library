import React from 'react';
import { View, Text, TouchableOpacity, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { styles } from './Section.styles';

export interface SectionProps {
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  headerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

export const Section: React.FC<SectionProps> = ({
  title,
  subtitle,
  actionLabel,
  onAction,
  children,
  style,
  headerStyle,
  titleStyle,
  contentStyle,
}) => (
  <View style={[styles.section, style]}>
    {(title || actionLabel) && (
      <View style={[styles.header, headerStyle]}>
        <View>
          {title && <Text style={[styles.title, titleStyle]}>{title}</Text>}
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        {actionLabel && (
          <TouchableOpacity onPress={onAction}>
            <Text style={styles.action}>{actionLabel}</Text>
          </TouchableOpacity>
        )}
      </View>
    )}
    <View style={[styles.content, contentStyle]}>{children}</View>
  </View>
);
