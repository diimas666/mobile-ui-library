import { ReactNode } from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';

export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type Size = 'sm' | 'md' | 'lg';

export interface BaseStyleProps {
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export interface SliderItem {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
}

export interface CartItemData {
  id: string;
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  title: string;
  icon?: ReactNode;
  image?: string;
}

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: number;
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
  icon?: ReactNode;
}

export interface OrderSummaryData {
  subtotal: number;
  delivery: number;
  discount: number;
  total: number;
}

export type {
  FilterOption,
  FilterGroup,
  FilterValues,
  SortOption,
  PriceRange,
} from './filters';
