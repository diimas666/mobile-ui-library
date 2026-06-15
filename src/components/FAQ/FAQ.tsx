import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  LayoutAnimation,
  Platform,
  UIManager,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { FaqItem } from '../../types';
import { faqItems as defaultFaq } from '../../mocks/faq';
import { styles } from './FAQ.styles';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface FaqAccordionItemProps {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  itemStyle?: StyleProp<ViewStyle>;
  questionStyle?: StyleProp<TextStyle>;
  answerStyle?: StyleProp<TextStyle>;
}

const FaqAccordionItem: React.FC<FaqAccordionItemProps> = ({
  item,
  isOpen,
  onToggle,
  itemStyle,
  questionStyle,
  answerStyle,
}) => {
  const rotateAnim = useRef(new Animated.Value(isOpen ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.timing(rotateAnim, {
      toValue: isOpen ? 1 : 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [isOpen, rotateAnim]);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  return (
    <View style={[styles.item, itemStyle]}>
      <TouchableOpacity style={styles.questionRow} onPress={onToggle} activeOpacity={0.7}>
        <Text style={[styles.question, questionStyle]}>{item.question}</Text>
        <Animated.Text style={[styles.icon, { transform: [{ rotate: rotation }] }]}>+</Animated.Text>
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.answerWrapper}>
          <Text style={[styles.answer, answerStyle]}>{item.answer}</Text>
        </View>
      )}
    </View>
  );
};

export interface FAQProps {
  data?: FaqItem[];
  allowMultiple?: boolean;
  style?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  questionStyle?: StyleProp<TextStyle>;
  answerStyle?: StyleProp<TextStyle>;
}

export const FAQ: React.FC<FAQProps> = ({
  data = defaultFaq,
  allowMultiple = false,
  style,
  itemStyle,
  questionStyle,
  answerStyle,
}) => {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) next.clear();
        next.add(id);
      }
      return next;
    });
  };

  return (
    <View style={[styles.container, style]}>
      {data.map((item) => (
        <FaqAccordionItem
          key={item.id}
          item={item}
          isOpen={openIds.has(item.id)}
          onToggle={() => toggle(item.id)}
          itemStyle={itemStyle}
          questionStyle={questionStyle}
          answerStyle={answerStyle}
        />
      ))}
    </View>
  );
};
