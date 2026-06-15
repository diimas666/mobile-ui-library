import { FilterGroup, SortOption } from '../types';

export const filterGroups: FilterGroup[] = [
  {
    id: 'category',
    title: 'Категория',
    multiSelect: true,
    options: [
      { id: 'electronics', label: 'Электроника' },
      { id: 'accessories', label: 'Аксессуары' },
      { id: 'home', label: 'Для дома' },
      { id: 'clothing', label: 'Одежда' },
      { id: 'sport', label: 'Спорт' },
    ],
  },
  {
    id: 'price',
    title: 'Цена',
    options: [
      { id: 'to1000', label: 'До 1 000 ₽' },
      { id: '1000-5000', label: '1 000 – 5 000 ₽' },
      { id: '5000-10000', label: '5 000 – 10 000 ₽' },
      { id: 'from10000', label: 'От 10 000 ₽' },
    ],
  },
  {
    id: 'rating',
    title: 'Рейтинг',
    options: [
      { id: '4plus', label: '4★ и выше' },
      { id: '3plus', label: '3★ и выше' },
    ],
  },
];

export const sortOptions: SortOption[] = [
  { id: 'popular', label: 'По популярности' },
  { id: 'price_asc', label: 'Сначала дешевле' },
  { id: 'price_desc', label: 'Сначала дороже' },
  { id: 'rating', label: 'По рейтингу' },
  { id: 'new', label: 'Сначала новые' },
];

export const quickFilters = [
  { id: 'sale', label: 'Скидки' },
  { id: 'new', label: 'Новинки' },
  { id: 'hit', label: 'Хиты' },
  { id: 'inStock', label: 'В наличии' },
];
