import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { componentRegistry, getComponentsByCategory } from './componentRegistry';
import { ComponentDoc, ComponentCategory, CATEGORY_LABELS } from './types';
import { showcaseStyles } from './styles';

const CATEGORIES: Array<{ id: 'all' | ComponentCategory; label: string }> = [
  { id: 'all', label: 'Все' },
  { id: 'ui', label: 'UI' },
  { id: 'navigation', label: 'Навигация' },
  { id: 'layout', label: 'Layout' },
  { id: 'content', label: 'Контент' },
  { id: 'ecommerce', label: 'Магазин' },
];

interface ShowcaseHomeProps {
  onSelect: (component: ComponentDoc) => void;
}

export const ShowcaseHome: React.FC<ShowcaseHomeProps> = ({ onSelect }) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | ComponentCategory>('all');

  const filtered = useMemo(() => {
    let list = getComponentsByCategory(category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.id.includes(q)
      );
    }
    return list;
  }, [search, category]);

  return (
    <SafeAreaView style={showcaseStyles.safe}>
      <View style={showcaseStyles.header}>
        <Text style={showcaseStyles.headerTitle}>Библиотека компонентов</Text>
        <Text style={showcaseStyles.headerSubtitle}>
          {componentRegistry.length} компонентов · React Native CLI
        </Text>
      </View>

      <TextInput
        style={showcaseStyles.search}
        placeholder="Поиск компонента..."
        placeholderTextColor="#9CA3AF"
        value={search}
        onChangeText={setSearch}
      />

      <View style={showcaseStyles.chips}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[showcaseStyles.chip, category === cat.id && showcaseStyles.chipActive]}
            onPress={() => setCategory(cat.id)}
          >
            <Text style={[showcaseStyles.chipText, category === cat.id && showcaseStyles.chipTextActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={showcaseStyles.count}>Найдено: {filtered.length}</Text>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={showcaseStyles.listItem} onPress={() => onSelect(item)} activeOpacity={0.7}>
            <Text style={showcaseStyles.listItemName}>{item.name}</Text>
            <Text style={showcaseStyles.listItemDesc} numberOfLines={2}>{item.description}</Text>
            <Text style={showcaseStyles.listItemCategory}>{CATEGORY_LABELS[item.category]}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};
