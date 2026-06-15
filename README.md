# Mobile UI Library

Библиотека React Native компонентов для быстрой сборки iOS и Android приложений (интернет-магазин, каталог, корзина).

## Запуск Showcase (React Native CLI)

```bash
cd ~/Desktop/mobile-ui-library
npm install
cd ios && pod install && cd ..   # macOS, для iOS
npm run ios                      # iOS
npm run android                  # Android
npm start                        # Metro bundler
```

Главный экран — **каталог всех 43 компонентов** с поиском, превью и копированием кода.
Полное текстовое описание: `COMPONENTS.txt`

## Структура

```
src/
├── components/          # Каждый компонент в своей папке
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.styles.ts   # Модульные стили (StyleSheet)
│   │   └── index.ts
│   ├── Carousel/
│   ├── FAQ/
│   ├── Cart/
│   └── ...
├── mocks/               # Заглушки данных (sliders, products, faq, cart)
├── theme/               # Цвета, отступы, типографика
├── types/               # Общие TypeScript типы
└── examples/            # Пример экрана магазина
```

## Подключение

1. Скопируйте папку `src` в свой Expo / React Native проект
2. Импортируйте нужные компоненты:

```tsx
import {
  Button,
  Carousel,
  FAQ,
  MobileHeader,
  ProductList,
  Cart,
  Checkout,
  bottomTabItems,
  sliders,
} from './src';
```

## Компоненты

### UI
| Компонент | Описание |
|-----------|----------|
| `Button` | Кнопка: variant, size, icon, title/children, style через пропсы |
| `Input` | Текстовое поле с label, error, иконками |
| `SearchInput` | Поиск с очисткой |
| `Link` | Ссылка с иконкой |
| `Badge` | Бейдж / метка |
| `Avatar` | Аватар с инициалами |
| `Checkbox` / `Switch` / `Radio` | Элементы форм |
| `Chip` | Тег / фильтр |
| `Rating` | Звёзды рейтинга |
| `Divider` | Разделитель |
| `Spinner` | Загрузка |
| `Skeleton` | Скелетон-загрузка |
| `ProgressBar` | Прогресс-бар |
| `Toast` | Всплывающее уведомление |

### Навигация
| Компонент | Описание |
|-----------|----------|
| `Header` | Заголовок с back, actions |
| `MobileHeader` | Мобильный хедер: поиск, корзина, меню |
| `Tabs` | Верхние табы |
| `BottomTabs` | Нижняя навигация |
| `Drawer` | Боковое меню с анимацией |

### Секции и контент
| Компонент | Описание |
|-----------|----------|
| `Section` | Секция с title, subtitle, action |
| `Card` | Карточка (elevated/outlined/flat) |
| `Carousel` | Карусель слайдов (данные из `sliders`) |
| `FAQ` | Вопрос-ответ с анимацией |
| `List` | Универсальный список |
| `Modal` | Модальное окно |
| `EmptyState` | Пустое состояние |
| `Stepper` | Шаги оформления |

### E-commerce
| Компонент | Описание |
|-----------|----------|
| `ProductCard` | Карточка товара |
| `ProductList` | Сетка товаров |
| `CategoryList` | Горизонтальный список категорий |
| `CartItem` | Позиция в корзине |
| `Cart` | Корзина целиком |
| `Checkout` | Оформление заказа |
| `OrderSummary` | Итоги заказа |
| `QuantitySelector` | +/- количество |
| `PriceTag` | Цена со скидкой |
| `PromoCode` | Промокод |

## Пример Button

```tsx
<Button
  title="Купить"
  variant="primary"        // primary | secondary | outline | ghost | danger
  size="md"                // sm | md | lg
  icon={<Icon name="cart" />}
  iconPosition="left"
  fullWidth
  onPress={() => {}}
  style={{ marginTop: 16 }}
  textStyle={{ fontSize: 18 }}
/>
```

## Пример Carousel

```tsx
import { Carousel, sliders } from './src';

<Carousel
  data={sliders}
  onSlidePress={(item) => console.log(item.link)}
/>
```

## Пример FAQ

```tsx
import { FAQ, faqItems } from './src';

<FAQ data={faqItems} allowMultiple={false} />
```

## Моки

Все заглушки в `src/mocks/`:
- `sliders` — слайды карусели
- `faqItems` — вопросы FAQ
- `products` / `categories` — товары и категории
- `cartItems` / `orderSummary` — корзина
- `bottomTabItems` / `drawerItems` — навигация

## Стилизация

Каждый компонент принимает `style`, `textStyle` и другие пропсы для кастомизации. Базовая тема в `src/theme/`.
