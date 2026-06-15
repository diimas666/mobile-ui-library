import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { ComponentDoc, CATEGORY_LABELS } from './types';
import { showcaseStyles } from './styles';
import { CopyCodeBlock } from './CopyCodeBlock';

interface ComponentDetailProps {
  component: ComponentDoc;
  onBack: () => void;
}

export const ComponentDetail: React.FC<ComponentDetailProps> = ({ component, onBack }) => (
  <SafeAreaView style={showcaseStyles.safe}>
    <TouchableOpacity style={showcaseStyles.backRow} onPress={onBack}>
      <Text style={showcaseStyles.backText}>← Назад к списку</Text>
    </TouchableOpacity>

    <ScrollView contentContainerStyle={showcaseStyles.detailScroll}>
      <Text style={{ fontSize: 26, fontWeight: '700', color: '#111827', marginBottom: 4 }}>
        {component.name}
      </Text>
      <Text style={{ fontSize: 13, color: '#2563EB', fontWeight: '600', marginBottom: 16 }}>
        {CATEGORY_LABELS[component.category]}
      </Text>

      <View style={showcaseStyles.section}>
        <Text style={showcaseStyles.sectionTitle}>Описание</Text>
        <Text style={showcaseStyles.description}>{component.description}</Text>
      </View>

      <View style={showcaseStyles.section}>
        <Text style={showcaseStyles.sectionTitle}>Превью</Text>
        <View style={showcaseStyles.previewBox}>{component.preview()}</View>
      </View>

      <View style={showcaseStyles.section}>
        <Text style={showcaseStyles.sectionTitle}>Пропсы ({component.props.length})</Text>
        {component.props.map((prop) => (
          <View key={prop.name} style={showcaseStyles.propRow}>
            <Text style={showcaseStyles.propName}>{prop.name}</Text>
            <Text style={showcaseStyles.propType}>{prop.type}</Text>
            <Text style={showcaseStyles.propDesc}>{prop.description}</Text>
            {prop.defaultValue && (
              <Text style={showcaseStyles.propDefault}>По умолчанию: {prop.defaultValue}</Text>
            )}
          </View>
        ))}
      </View>

      <View style={showcaseStyles.section}>
        <Text style={showcaseStyles.sectionTitle}>Код для копирования</Text>
        <CopyCodeBlock code={component.code} />
      </View>
    </ScrollView>
  </SafeAreaView>
);
