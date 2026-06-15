import { ReactNode } from 'react';

export type ComponentCategory = 'ui' | 'navigation' | 'layout' | 'content' | 'ecommerce';

export interface PropDoc {
  name: string;
  type: string;
  description: string;
  defaultValue?: string;
}

export interface ComponentDoc {
  id: string;
  name: string;
  category: ComponentCategory;
  description: string;
  props: PropDoc[];
  code: string;
  preview: () => ReactNode;
}

export const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  ui: 'UI элементы',
  navigation: 'Навигация',
  layout: 'Секции и layout',
  content: 'Контент',
  ecommerce: 'Интернет-магазин',
};
