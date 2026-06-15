import React from 'react';
import { View, Image, Text, StyleProp, ViewStyle, ImageStyle } from 'react-native';
import { Size } from '../../types';
import { styles } from './Avatar.styles';

export interface AvatarProps {
  source?: { uri: string };
  name?: string;
  size?: Size | 'xl';
  online?: boolean;
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
}

const sizeMap = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
  xl: styles.xl,
};

const textSizeMap = {
  sm: styles.initialsTextSm,
  md: styles.initialsTextMd,
  lg: styles.initialsTextLg,
  xl: styles.initialsTextXl,
};

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'md',
  online = false,
  style,
  imageStyle,
}) => {
  const initials = name
    ?.split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={[styles.container, style]}>
      {source ? (
        <Image source={source} style={[styles.image, sizeMap[size], imageStyle]} />
      ) : (
        <View style={[styles.initials, sizeMap[size]]}>
          <Text style={[styles.initialsText, textSizeMap[size]]}>{initials ?? '?'}</Text>
        </View>
      )}
      {online && <View style={styles.online} />}
    </View>
  );
};
