import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { styles } from './List.styles';

export interface ListItemData {
  id: string;
  title: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
}

export interface ListProps {
  data: ListItemData[];
  onItemPress?: (item: ListItemData) => void;
  style?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
}

export const List: React.FC<ListProps> = ({
  data,
  onItemPress,
  style,
  itemStyle,
  titleStyle,
  subtitleStyle,
}) => {
  const renderItem = ({ item }: { item: ListItemData }) => (
    <TouchableOpacity
      style={[styles.item, itemStyle]}
      onPress={() => onItemPress?.(item)}
      disabled={!onItemPress}
      activeOpacity={onItemPress ? 0.7 : 1}
    >
      {item.left && <View style={styles.left}>{item.left}</View>}
      <View style={styles.content}>
        <Text style={[styles.title, titleStyle]}>{item.title}</Text>
        {item.subtitle && <Text style={[styles.subtitle, subtitleStyle]}>{item.subtitle}</Text>}
      </View>
      {item.right && <View style={styles.right}>{item.right}</View>}
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      style={style}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
};
