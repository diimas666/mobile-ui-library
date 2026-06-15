import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { SliderItem } from '../../types';
import { sliders as defaultSliders } from '../../mocks/sliders';
import { styles } from './Carousel.styles';

const { width } = Dimensions.get('window');

export interface CarouselProps {
  data?: SliderItem[];
  onSlidePress?: (item: SliderItem) => void;
  autoPlay?: boolean;
  style?: StyleProp<ViewStyle>;
  slideStyle?: StyleProp<ViewStyle>;
}

export const Carousel: React.FC<CarouselProps> = ({
  data = defaultSliders,
  onSlidePress,
  style,
  slideStyle,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / (width - 32));
    setActiveIndex(index);
  };

  const renderSlide = ({ item }: { item: SliderItem }) => (
    <TouchableOpacity
      style={[styles.slide, slideStyle]}
      onPress={() => onSlidePress?.(item)}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.overlay}>
        <Text style={styles.title}>{item.title}</Text>
        {item.subtitle && <Text style={styles.subtitle}>{item.subtitle}</Text>}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, style]}>
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        snapToInterval={width - 32}
        decelerationRate="fast"
      />
      <View style={styles.dots}>
        {data.map((_, index) => (
          <View key={index} style={[styles.dot, index === activeIndex && styles.dotActive]} />
        ))}
      </View>
    </View>
  );
};
