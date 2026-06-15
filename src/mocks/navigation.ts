import { TabItem } from '../types';

export const bottomTabItems: TabItem[] = [
  { id: 'home', label: 'Главная' },
  { id: 'catalog', label: 'Каталог' },
  { id: 'cart', label: 'Корзина', badge: 2 },
  { id: 'profile', label: 'Профиль' },
];

export const drawerItems = [
  { id: 'home', label: 'Главная', href: '/' },
  { id: 'catalog', label: 'Каталог', href: '/catalog' },
  { id: 'orders', label: 'Мои заказы', href: '/orders' },
  { id: 'favorites', label: 'Избранное', href: '/favorites' },
  { id: 'settings', label: 'Настройки', href: '/settings' },
  { id: 'support', label: 'Поддержка', href: '/support' },
];
