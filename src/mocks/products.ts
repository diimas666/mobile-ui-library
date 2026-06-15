import { Product, Category } from '../types';

export const products: Product[] = [
  {
    id: '1',
    title: 'Беспроводные наушники Pro',
    description: 'Шумоподавление, 30 часов работы',
    price: 4990,
    oldPrice: 6990,
    image: 'https://picsum.photos/seed/product1/400/400',
    category: 'electronics',
    rating: 4.8,
    inStock: true,
  },
  {
    id: '2',
    title: 'Смарт-часы Fit X',
    description: 'Пульсометр, GPS, водозащита IP68',
    price: 8990,
    image: 'https://picsum.photos/seed/product2/400/400',
    category: 'electronics',
    rating: 4.5,
    inStock: true,
  },
  {
    id: '3',
    title: 'Кожаный рюкзак Urban',
    description: 'Отделение для ноутбука 15"',
    price: 3490,
    oldPrice: 4290,
    image: 'https://picsum.photos/seed/product3/400/400',
    category: 'accessories',
    rating: 4.6,
    inStock: true,
  },
  {
    id: '4',
    title: 'Термокружка Steel 500ml',
    description: 'Держит тепло 12 часов',
    price: 1290,
    image: 'https://picsum.photos/seed/product4/400/400',
    category: 'home',
    rating: 4.3,
    inStock: false,
  },
];

export const categories: Category[] = [
  { id: 'electronics', title: 'Электроника', image: 'https://picsum.photos/seed/cat1/200/200' },
  { id: 'accessories', title: 'Аксессуары', image: 'https://picsum.photos/seed/cat2/200/200' },
  { id: 'home', title: 'Для дома', image: 'https://picsum.photos/seed/cat3/200/200' },
  { id: 'clothing', title: 'Одежда', image: 'https://picsum.photos/seed/cat4/200/200' },
  { id: 'sport', title: 'Спорт', image: 'https://picsum.photos/seed/cat5/200/200' },
  { id: 'beauty', title: 'Красота', image: 'https://picsum.photos/seed/cat6/200/200' },
];
