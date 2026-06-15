import React from 'react';
import { View, Text, StyleProp, ViewStyle, TextStyle } from 'react-native';
import { Button } from '../Button';
import { styles } from './EmptyState.styles';

export interface EmptyStateProps {
  icon?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  descriptionStyle?: StyleProp<TextStyle>;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📭',
  title,
  description,
  actionLabel,
  onAction,
  style,
  titleStyle,
  descriptionStyle,
}) => (
  <View style={[styles.container, style]}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={[styles.title, titleStyle]}>{title}</Text>
    {description && <Text style={[styles.description, descriptionStyle]}>{description}</Text>}
    {actionLabel && onAction && (
      <View style={styles.action}>
        <Button title={actionLabel} onPress={onAction} />
      </View>
    )}
  </View>
);
