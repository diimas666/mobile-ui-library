import React, { useState } from 'react';
import { View, Text } from 'react-native';
import {
  Button,
  Input,
  SearchInput,
  Link,
  Badge,
  Avatar,
  Checkbox,
  Switch,
  Divider,
  Spinner,
  Chip,
  Rating,
  Radio,
  ProgressBar,
  Toast,
  Skeleton,
  Header,
  MobileHeader,
  Tabs,
  BottomTabs,
  Drawer,
  Section,
  Card,
  List,
  Modal,
  BottomSheet,
  Filter,
  FilterModal,
  SortModal,
  EmptyState,
  Stepper,
  Carousel,
  FAQ,
  ProductCard,
  ProductList,
  CategoryList,
  CartItem,
  Cart,
  Checkout,
  OrderSummary,
  QuantitySelector,
  PriceTag,
  PromoCode,
} from '../components';
import {
  sliders,
  faqItems,
  products,
  cartItems,
  orderSummary,
  bottomTabItems,
} from '../mocks';
import { ComponentDoc } from './types';

const noop = () => {};

export const componentRegistry: ComponentDoc[] = [
  {
    id: 'button',
    name: 'Button',
    category: 'ui',
    description: 'Универсальная кнопка с вариантами оформления, размерами, иконкой и состоянием загрузки. Поддерживает title или children.',
    props: [
      { name: 'title', type: 'string', description: 'Текст кнопки' },
      { name: 'children', type: 'ReactNode', description: 'Контент вместо title' },
      { name: 'variant', type: 'primary | secondary | outline | ghost | danger', description: 'Стиль кнопки', defaultValue: 'primary' },
      { name: 'size', type: 'sm | md | lg', description: 'Размер', defaultValue: 'md' },
      { name: 'icon', type: 'ReactNode', description: 'Иконка (необязательно)' },
      { name: 'iconPosition', type: 'left | right', description: 'Позиция иконки', defaultValue: 'left' },
      { name: 'loading', type: 'boolean', description: 'Показать спиннер', defaultValue: 'false' },
      { name: 'disabled', type: 'boolean', description: 'Отключить кнопку', defaultValue: 'false' },
      { name: 'fullWidth', type: 'boolean', description: 'На всю ширину', defaultValue: 'false' },
      { name: 'style', type: 'StyleProp<ViewStyle>', description: 'Кастомные стили контейнера' },
      { name: 'textStyle', type: 'StyleProp<TextStyle>', description: 'Кастомные стили текста' },
      { name: 'onPress', type: '() => void', description: 'Обработчик нажатия' },
    ],
    code: `import { Button } from './src';

<Button
  title="Купить"
  variant="primary"
  size="md"
  icon={<Text>🛒</Text>}
  onPress={() => console.log('pressed')}
  style={{ marginTop: 16 }}
/>`,
    preview: () => (
      <View style={{ gap: 8 }}>
        <Button title="Primary" onPress={noop} />
        <Button title="Outline" variant="outline" onPress={noop} />
        <Button title="С иконкой" icon={<Text>★</Text>} onPress={noop} />
      </View>
    ),
  },
  {
    id: 'input',
    name: 'Input',
    category: 'ui',
    description: 'Текстовое поле с label, подсказкой, ошибкой и иконками слева/справа.',
    props: [
      { name: 'label', type: 'string', description: 'Подпись поля' },
      { name: 'error', type: 'string', description: 'Текст ошибки' },
      { name: 'hint', type: 'string', description: 'Подсказка под полем' },
      { name: 'iconLeft', type: 'ReactNode', description: 'Иконка слева' },
      { name: 'iconRight', type: 'ReactNode', description: 'Иконка справа' },
      { name: 'style', type: 'StyleProp<ViewStyle>', description: 'Стили контейнера' },
      { name: 'inputStyle', type: 'StyleProp<TextStyle>', description: 'Стили поля ввода' },
    ],
    code: `import { Input } from './src';

<Input
  label="Email"
  placeholder="name@mail.com"
  keyboardType="email-address"
  onChangeText={setEmail}
/>`,
    preview: () => <Input label="Имя" placeholder="Введите имя" />,
  },
  {
    id: 'search-input',
    name: 'SearchInput',
    category: 'ui',
    description: 'Поле поиска с кнопкой очистки и callback при submit.',
    props: [
      { name: 'value', type: 'string', description: 'Значение поиска' },
      { name: 'placeholder', type: 'string', description: 'Placeholder', defaultValue: 'Поиск...' },
      { name: 'onChangeText', type: '(text: string) => void', description: 'Изменение текста' },
      { name: 'onSubmit', type: '(text: string) => void', description: 'Нажатие Enter/Search' },
      { name: 'onClear', type: '() => void', description: 'Очистка поля' },
    ],
    code: `import { SearchInput } from './src';

<SearchInput
  value={query}
  onChangeText={setQuery}
  onSubmit={(text) => search(text)}
  placeholder="Поиск товаров..."
/>`,
    preview: () => <SearchInput placeholder="Поиск..." />,
  },
  {
    id: 'link',
    name: 'Link',
    category: 'ui',
    description: 'Кликабельная ссылка с размерами, подчёркиванием и иконкой.',
    props: [
      { name: 'title', type: 'string', description: 'Текст ссылки' },
      { name: 'size', type: 'sm | md | lg', description: 'Размер', defaultValue: 'md' },
      { name: 'underline', type: 'boolean', description: 'Подчёркивание', defaultValue: 'false' },
      { name: 'onPress', type: '() => void', description: 'Обработчик' },
    ],
    code: `import { Link } from './src';

<Link title="Подробнее" underline onPress={() => {}} />`,
    preview: () => <Link title="Подробнее" underline onPress={noop} />,
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'ui',
    description: 'Цветная метка для статусов, скидок и тегов.',
    props: [
      { name: 'label', type: 'string', description: 'Текст бейджа' },
      { name: 'variant', type: 'primary | secondary | success | warning | error', description: 'Цвет', defaultValue: 'primary' },
      { name: 'size', type: 'sm | md | lg', description: 'Размер', defaultValue: 'md' },
    ],
    code: `import { Badge } from './src';

<Badge label="Новинка" variant="success" />`,
    preview: () => (
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Badge label="Новинка" variant="success" />
        <Badge label="-20%" variant="error" />
      </View>
    ),
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'ui',
    description: 'Аватар с фото или инициалами, индикатор онлайн-статуса.',
    props: [
      { name: 'source', type: '{ uri: string }', description: 'URL изображения' },
      { name: 'name', type: 'string', description: 'Имя для инициалов' },
      { name: 'size', type: 'sm | md | lg | xl', description: 'Размер', defaultValue: 'md' },
      { name: 'online', type: 'boolean', description: 'Зелёная точка онлайн', defaultValue: 'false' },
    ],
    code: `import { Avatar } from './src';

<Avatar name="Иван Петров" size="lg" online />`,
    preview: () => (
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Avatar name="Иван Петров" />
        <Avatar source={{ uri: 'https://picsum.photos/100' }} online />
      </View>
    ),
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'ui',
    description: 'Чекбокс с опциональной подписью.',
    props: [
      { name: 'label', type: 'string', description: 'Подпись' },
      { name: 'checked', type: 'boolean', description: 'Состояние', defaultValue: 'false' },
      { name: 'onChange', type: '(checked: boolean) => void', description: 'Изменение' },
    ],
    code: `import { Checkbox } from './src';

<Checkbox label="Согласен с условиями" checked={agreed} onChange={setAgreed} />`,
    preview: () => {
      const Preview = () => {
        const [checked, setChecked] = useState(true);
        return <Checkbox label="Согласен" checked={checked} onChange={setChecked} />;
      };
      return <Preview />;
    },
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'ui',
    description: 'Переключатель вкл/выкл с подписью.',
    props: [
      { name: 'label', type: 'string', description: 'Подпись' },
      { name: 'value', type: 'boolean', description: 'Состояние', defaultValue: 'false' },
      { name: 'onValueChange', type: '(value: boolean) => void', description: 'Изменение' },
    ],
    code: `import { Switch } from './src';

<Switch label="Уведомления" value={enabled} onValueChange={setEnabled} />`,
    preview: () => {
      const Preview = () => {
        const [value, setValue] = useState(true);
        return <Switch label="Уведомления" value={value} onValueChange={setValue} />;
      };
      return <Preview />;
    },
  },
  {
    id: 'radio',
    name: 'Radio',
    category: 'ui',
    description: 'Радиокнопка для выбора одного варианта из группы.',
    props: [
      { name: 'label', type: 'string', description: 'Подпись' },
      { name: 'selected', type: 'boolean', description: 'Выбран', defaultValue: 'false' },
      { name: 'onSelect', type: '() => void', description: 'Выбор' },
    ],
    code: `import { Radio } from './src';

<Radio label="Курьер" selected={method === 'courier'} onSelect={() => setMethod('courier')} />`,
    preview: () => <Radio label="Курьер" selected onSelect={noop} />,
  },
  {
    id: 'divider',
    name: 'Divider',
    category: 'ui',
    description: 'Горизонтальный или вертикальный разделитель, с текстом посередине.',
    props: [
      { name: 'text', type: 'string', description: 'Текст между линиями' },
      { name: 'vertical', type: 'boolean', description: 'Вертикальный', defaultValue: 'false' },
    ],
    code: `import { Divider } from './src';

<Divider text="или" />`,
    preview: () => <Divider text="или" />,
  },
  {
    id: 'spinner',
    name: 'Spinner',
    category: 'ui',
    description: 'Индикатор загрузки.',
    props: [
      { name: 'size', type: 'sm | md | lg', description: 'Размер', defaultValue: 'md' },
      { name: 'color', type: 'string', description: 'Цвет спиннера' },
    ],
    code: `import { Spinner } from './src';

<Spinner size="lg" />`,
    preview: () => <Spinner />,
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'ui',
    description: 'Скелетон-заглушка при загрузке контента с пульсирующей анимацией.',
    props: [
      { name: 'variant', type: 'text | title | avatar | card | custom', description: 'Пресет формы', defaultValue: 'text' },
      { name: 'width', type: 'number | string', description: 'Ширина' },
      { name: 'height', type: 'number', description: 'Высота' },
    ],
    code: `import { Skeleton } from './src';

<Skeleton variant="card" />
<Skeleton variant="title" />`,
    preview: () => (
      <View style={{ gap: 8 }}>
        <Skeleton variant="title" />
        <Skeleton variant="text" />
        <Skeleton variant="text" width="70%" />
      </View>
    ),
  },
  {
    id: 'chip',
    name: 'Chip',
    category: 'ui',
    description: 'Тег/фильтр с активным состоянием и кнопкой закрытия.',
    props: [
      { name: 'label', type: 'string', description: 'Текст' },
      { name: 'active', type: 'boolean', description: 'Активный', defaultValue: 'false' },
      { name: 'outline', type: 'boolean', description: 'Контурный стиль', defaultValue: 'false' },
      { name: 'onPress', type: '() => void', description: 'Нажатие' },
      { name: 'onClose', type: '() => void', description: 'Закрытие' },
    ],
    code: `import { Chip } from './src';

<Chip label="Скидки" active onPress={() => {}} />`,
    preview: () => (
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Chip label="Новинки" active />
        <Chip label="Хиты" />
      </View>
    ),
  },
  {
    id: 'rating',
    name: 'Rating',
    category: 'ui',
    description: 'Отображение рейтинга звёздами с опциональным счётчиком отзывов.',
    props: [
      { name: 'value', type: 'number', description: 'Значение 0-5' },
      { name: 'max', type: 'number', description: 'Максимум звёзд', defaultValue: '5' },
      { name: 'showCount', type: 'boolean', description: 'Показать число отзывов', defaultValue: 'false' },
      { name: 'count', type: 'number', description: 'Количество отзывов' },
    ],
    code: `import { Rating } from './src';

<Rating value={4.5} showCount count={128} />`,
    preview: () => <Rating value={4.5} showCount count={128} />,
  },
  {
    id: 'progress-bar',
    name: 'ProgressBar',
    category: 'ui',
    description: 'Полоса прогресса от 0 до 100%.',
    props: [
      { name: 'progress', type: 'number', description: 'Процент 0-100' },
      { name: 'size', type: 'sm | md | lg', description: 'Высота', defaultValue: 'md' },
      { name: 'color', type: 'string', description: 'Цвет заливки' },
    ],
    code: `import { ProgressBar } from './src';

<ProgressBar progress={65} />`,
    preview: () => <ProgressBar progress={65} />,
  },
  {
    id: 'toast',
    name: 'Toast',
    category: 'ui',
    description: 'Всплывающее уведомление с автоскрытием и вариантами success/error/warning.',
    props: [
      { name: 'visible', type: 'boolean', description: 'Видимость' },
      { name: 'message', type: 'string', description: 'Текст' },
      { name: 'variant', type: 'default | success | error | warning', description: 'Стиль', defaultValue: 'default' },
      { name: 'duration', type: 'number', description: 'Время показа мс', defaultValue: '3000' },
      { name: 'onHide', type: '() => void', description: 'После скрытия' },
    ],
    code: `import { Toast } from './src';

<Toast visible={show} message="Товар добавлен!" variant="success" onHide={() => setShow(false)} />`,
    preview: () => <Toast visible message="Товар добавлен!" variant="success" />,
  },
  {
    id: 'header',
    name: 'Header',
    category: 'navigation',
    description: 'Заголовок экрана с кнопкой назад и слотами left/center/right.',
    props: [
      { name: 'title', type: 'string', description: 'Заголовок' },
      { name: 'subtitle', type: 'string', description: 'Подзаголовок' },
      { name: 'showBack', type: 'boolean', description: 'Кнопка назад', defaultValue: 'false' },
      { name: 'onBack', type: '() => void', description: 'Назад' },
      { name: 'leftAction', type: 'ReactNode', description: 'Левый слот' },
      { name: 'rightAction', type: 'ReactNode', description: 'Правый слот' },
    ],
    code: `import { Header } from './src';

<Header title="Каталог" showBack onBack={() => navigation.goBack()} />`,
    preview: () => <Header title="Каталог" showBack onBack={noop} />,
  },
  {
    id: 'mobile-header',
    name: 'MobileHeader',
    category: 'navigation',
    description: 'Мобильный хедер магазина: меню, поиск, корзина с бейджем.',
    props: [
      { name: 'logo', type: 'string', description: 'Логотип', defaultValue: 'Shop' },
      { name: 'searchValue', type: 'string', description: 'Значение поиска' },
      { name: 'onSearchChange', type: '(text: string) => void', description: 'Поиск' },
      { name: 'cartCount', type: 'number', description: 'Число в корзине' },
      { name: 'onCartPress', type: '() => void', description: 'Корзина' },
      { name: 'onMenuPress', type: '() => void', description: 'Меню' },
      { name: 'showSearch', type: 'boolean', description: 'Показать поиск', defaultValue: 'true' },
    ],
    code: `import { MobileHeader } from './src';

<MobileHeader
  searchValue={search}
  onSearchChange={setSearch}
  cartCount={3}
  onCartPress={() => navigation.navigate('Cart')}
  onMenuPress={() => setDrawerOpen(true)}
/>`,
    preview: () => <MobileHeader cartCount={2} onMenuPress={noop} onCartPress={noop} />,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'navigation',
    description: 'Горизонтальные табы с бейджами.',
    props: [
      { name: 'items', type: 'TabItem[]', description: 'Массив табов { id, label, badge? }' },
      { name: 'activeId', type: 'string', description: 'Активный таб' },
      { name: 'onChange', type: '(id: string) => void', description: 'Смена таба' },
    ],
    code: `import { Tabs } from './src';

<Tabs items={tabs} activeId={active} onChange={setActive} />`,
    preview: () => {
      const Preview = () => {
        const [active, setActive] = useState('all');
        return (
          <Tabs
            items={[
              { id: 'all', label: 'Все' },
              { id: 'new', label: 'Новинки', badge: 5 },
              { id: 'sale', label: 'Скидки' },
            ]}
            activeId={active}
            onChange={setActive}
          />
        );
      };
      return <Preview />;
    },
  },
  {
    id: 'bottom-tabs',
    name: 'BottomTabs',
    category: 'navigation',
    description: 'Нижняя навигация приложения с иконками и бейджами.',
    props: [
      { name: 'items', type: 'TabItem[]', description: 'Пункты навигации' },
      { name: 'activeId', type: 'string', description: 'Активный пункт' },
      { name: 'onChange', type: '(id: string) => void', description: 'Смена экрана' },
    ],
    code: `import { BottomTabs, bottomTabItems } from './src';

<BottomTabs items={bottomTabItems} activeId={tab} onChange={setTab} />`,
    preview: () => <BottomTabs items={bottomTabItems} activeId="home" onChange={noop} />,
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'navigation',
    description: 'Боковое меню с анимацией выезда и overlay.',
    props: [
      { name: 'visible', type: 'boolean', description: 'Открыт/закрыт' },
      { name: 'items', type: 'DrawerItem[]', description: 'Пункты меню' },
      { name: 'activeId', type: 'string', description: 'Активный пункт' },
      { name: 'onClose', type: '() => void', description: 'Закрыть' },
      { name: 'onItemPress', type: '(item) => void', description: 'Выбор пункта' },
    ],
    code: `import { Drawer, drawerItems } from './src';

<Drawer
  visible={open}
  items={drawerItems}
  onClose={() => setOpen(false)}
  onItemPress={(item) => navigate(item.href)}
/>`,
    preview: () => <Text style={{ color: '#6B7280' }}>Откройте Drawer на экране приложения</Text>,
  },
  {
    id: 'section',
    name: 'Section',
    category: 'layout',
    description: 'Секция контента с заголовком, подзаголовком и кнопкой действия.',
    props: [
      { name: 'title', type: 'string', description: 'Заголовок' },
      { name: 'subtitle', type: 'string', description: 'Подзаголовок' },
      { name: 'actionLabel', type: 'string', description: 'Текст кнопки "Все"' },
      { name: 'onAction', type: '() => void', description: 'Действие' },
      { name: 'children', type: 'ReactNode', description: 'Контент секции' },
    ],
    code: `import { Section } from './src';

<Section title="Популярное" actionLabel="Все" onAction={() => {}}>
  <ProductList />
</Section>`,
    preview: () => (
      <Section title="Популярное" actionLabel="Все" onAction={noop}>
        <Text style={{ color: '#6B7280' }}>Контент секции</Text>
      </Section>
    ),
  },
  {
    id: 'card',
    name: 'Card',
    category: 'layout',
    description: 'Карточка-контейнер: elevated, outlined или flat. Может быть кликабельной.',
    props: [
      { name: 'variant', type: 'elevated | outlined | flat', description: 'Стиль', defaultValue: 'elevated' },
      { name: 'onPress', type: '() => void', description: 'Сделать кликабельной' },
      { name: 'children', type: 'ReactNode', description: 'Контент' },
    ],
    code: `import { Card } from './src';

<Card variant="elevated" onPress={() => {}}>
  <Text>Контент карточки</Text>
</Card>`,
    preview: () => (
      <Card>
        <Text style={{ fontWeight: '600' }}>Карточка</Text>
        <Text style={{ color: '#6B7280', marginTop: 4 }}>Описание внутри</Text>
      </Card>
    ),
  },
  {
    id: 'list',
    name: 'List',
    category: 'layout',
    description: 'Универсальный список с left/right слотами и подзаголовком.',
    props: [
      { name: 'data', type: 'ListItemData[]', description: 'Данные списка' },
      { name: 'onItemPress', type: '(item) => void', description: 'Нажатие на элемент' },
    ],
    code: `import { List } from './src';

<List
  data={[
    { id: '1', title: 'Заказы', subtitle: '3 активных' },
    { id: '2', title: 'Избранное' },
  ]}
  onItemPress={(item) => {}}
/>`,
    preview: () => (
      <List
        data={[
          { id: '1', title: 'Мои заказы', subtitle: '3 активных' },
          { id: '2', title: 'Избранное', subtitle: '12 товаров' },
        ]}
        onItemPress={noop}
      />
    ),
  },
  {
    id: 'modal',
    name: 'Modal',
    category: 'layout',
    description: 'Модальное окно с заголовком, контентом и кнопками подтверждения.',
    props: [
      { name: 'visible', type: 'boolean', description: 'Видимость' },
      { name: 'title', type: 'string', description: 'Заголовок' },
      { name: 'onConfirm', type: '() => void', description: 'Подтвердить' },
      { name: 'onCancel', type: '() => void', description: 'Отмена' },
      { name: 'children', type: 'ReactNode', description: 'Контент' },
    ],
    code: `import { Modal } from './src';

<Modal
  visible={show}
  title="Удалить товар?"
  onConfirm={handleDelete}
  onCancel={() => setShow(false)}
>
  <Text>Это действие нельзя отменить</Text>
</Modal>`,
    preview: () => {
      const Preview = () => {
        const [show, setShow] = useState(false);
        return (
          <View>
            <Button title="Открыть Modal" onPress={() => setShow(true)} />
            <Modal
              visible={show}
              title="Удалить товар?"
              onConfirm={() => setShow(false)}
              onCancel={() => setShow(false)}
            >
              <Text>Это действие нельзя отменить</Text>
            </Modal>
          </View>
        );
      };
      return <Preview />;
    },
  },
  {
    id: 'bottom-sheet',
    name: 'BottomSheet',
    category: 'layout',
    description: 'Нижняя модалка (bottom sheet) с анимацией выезда снизу. Handle, заголовок, footer-слот.',
    props: [
      { name: 'visible', type: 'boolean', description: 'Видимость' },
      { name: 'title', type: 'string', description: 'Заголовок' },
      { name: 'onClose', type: '() => void', description: 'Закрыть' },
      { name: 'footer', type: 'ReactNode', description: 'Нижний слот (кнопки)' },
      { name: 'scrollable', type: 'boolean', description: 'Скролл контента', defaultValue: 'true' },
      { name: 'children', type: 'ReactNode', description: 'Контент' },
    ],
    code: `import { BottomSheet } from './src';

<BottomSheet
  visible={open}
  title="Выберите размер"
  onClose={() => setOpen(false)}
  footer={<Button title="Готово" onPress={() => setOpen(false)} />}
>
  <Text>Контент bottom sheet</Text>
</BottomSheet>`,
    preview: () => {
      const Preview = () => {
        const [open, setOpen] = useState(false);
        return (
          <View>
            <Button title="Открыть BottomSheet" variant="outline" onPress={() => setOpen(true)} />
            <BottomSheet visible={open} title="Выберите размер" onClose={() => setOpen(false)}>
              <Text style={{ color: '#6B7280', marginBottom: 8 }}>S · M · L · XL</Text>
            </BottomSheet>
          </View>
        );
      };
      return <Preview />;
    },
  },
  {
    id: 'filter',
    name: 'Filter',
    category: 'ecommerce',
    description: 'Панель быстрой фильтрации: чипы (Скидки, Новинки...), кнопка сортировки и «Фильтры» с бейджем.',
    props: [
      { name: 'quickFilters', type: 'QuickFilter[]', description: 'Быстрые фильтры', defaultValue: 'quickFilters из mocks' },
      { name: 'activeQuickFilters', type: 'string[]', description: 'Активные чипы' },
      { name: 'activeFiltersCount', type: 'number', description: 'Число на бейдже «Фильтры»' },
      { name: 'onQuickFilterToggle', type: '(id: string) => void', description: 'Переключить чип' },
      { name: 'onOpenFilters', type: '() => void', description: 'Открыть FilterModal' },
      { name: 'onOpenSort', type: '() => void', description: 'Открыть SortModal' },
      { name: 'showSort', type: 'boolean', description: 'Кнопка сортировки', defaultValue: 'true' },
    ],
    code: `import { Filter, quickFilters } from './src';

<Filter
  quickFilters={quickFilters}
  activeQuickFilters={active}
  activeFiltersCount={3}
  onQuickFilterToggle={toggleQuick}
  onOpenFilters={() => setFilterOpen(true)}
  onOpenSort={() => setSortOpen(true)}
/>`,
    preview: () => {
      const Preview = () => {
        const [active, setActive] = useState<string[]>(['sale']);
        return (
          <Filter
            activeQuickFilters={active}
            activeFiltersCount={2}
            onQuickFilterToggle={(id) =>
              setActive((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
            }
            onOpenFilters={noop}
            onOpenSort={noop}
          />
        );
      };
      return <Preview />;
    },
  },
  {
    id: 'filter-modal',
    name: 'FilterModal',
    category: 'ecommerce',
    description: 'Полная модалка фильтров в BottomSheet: категории, цена, рейтинг, «Только в наличии». Сброс и Применить.',
    props: [
      { name: 'visible', type: 'boolean', description: 'Видимость' },
      { name: 'groups', type: 'FilterGroup[]', description: 'Группы фильтров', defaultValue: 'filterGroups из mocks' },
      { name: 'values', type: 'FilterValues', description: 'Выбранные значения' },
      { name: 'inStockOnly', type: 'boolean', description: 'Только в наличии', defaultValue: 'false' },
      { name: 'onApply', type: '(values, inStock) => void', description: 'Применить' },
      { name: 'onReset', type: '() => void', description: 'Сбросить' },
      { name: 'onClose', type: '() => void', description: 'Закрыть' },
    ],
    code: `import { FilterModal, filterGroups } from './src';

<FilterModal
  visible={open}
  groups={filterGroups}
  values={filterValues}
  inStockOnly={inStock}
  onClose={() => setOpen(false)}
  onApply={(values, inStock) => applyFilters(values, inStock)}
  onReset={resetFilters}
/>`,
    preview: () => {
      const Preview = () => {
        const [open, setOpen] = useState(false);
        return (
          <View>
            <Button title="Открыть фильтры" onPress={() => setOpen(true)} />
            <FilterModal
              visible={open}
              onClose={() => setOpen(false)}
              onApply={noop}
            />
          </View>
        );
      };
      return <Preview />;
    },
  },
  {
    id: 'sort-modal',
    name: 'SortModal',
    category: 'ecommerce',
    description: 'Модалка сортировки: популярность, цена, рейтинг, новинки. BottomSheet со списком и галочкой.',
    props: [
      { name: 'visible', type: 'boolean', description: 'Видимость' },
      { name: 'options', type: 'SortOption[]', description: 'Варианты', defaultValue: 'sortOptions из mocks' },
      { name: 'selectedId', type: 'string', description: 'Выбранный вариант' },
      { name: 'onSelect', type: '(option) => void', description: 'Выбор' },
      { name: 'onClose', type: '() => void', description: 'Закрыть' },
    ],
    code: `import { SortModal, sortOptions } from './src';

<SortModal
  visible={open}
  options={sortOptions}
  selectedId={sort}
  onClose={() => setOpen(false)}
  onSelect={(opt) => setSort(opt.id)}
/>`,
    preview: () => {
      const Preview = () => {
        const [open, setOpen] = useState(false);
        const [sort, setSort] = useState('popular');
        return (
          <View>
            <Button title="Сортировка" variant="outline" onPress={() => setOpen(true)} />
            <SortModal
              visible={open}
              selectedId={sort}
              onClose={() => setOpen(false)}
              onSelect={(opt) => setSort(opt.id)}
            />
          </View>
        );
      };
      return <Preview />;
    },
  },
  {
    id: 'empty-state',
    name: 'EmptyState',
    category: 'layout',
    description: 'Пустое состояние: иконка, заголовок, описание и кнопка действия.',
    props: [
      { name: 'icon', type: 'string', description: 'Эмодзи-иконка', defaultValue: '📭' },
      { name: 'title', type: 'string', description: 'Заголовок' },
      { name: 'description', type: 'string', description: 'Описание' },
      { name: 'actionLabel', type: 'string', description: 'Кнопка' },
      { name: 'onAction', type: '() => void', description: 'Действие' },
    ],
    code: `import { EmptyState } from './src';

<EmptyState
  icon="🛒"
  title="Корзина пуста"
  description="Добавьте товары из каталога"
  actionLabel="В каталог"
  onAction={() => {}}
/>`,
    preview: () => <EmptyState title="Ничего не найдено" description="Попробуйте другой запрос" />,
  },
  {
    id: 'stepper',
    name: 'Stepper',
    category: 'layout',
    description: 'Шаги оформления заказа: корзина → доставка → оплата.',
    props: [
      { name: 'steps', type: 'StepperStep[]', description: 'Шаги { id, label }' },
      { name: 'currentStep', type: 'number', description: 'Текущий шаг (0-based)' },
    ],
    code: `import { Stepper } from './src';

<Stepper
  steps={[
    { id: '1', label: 'Корзина' },
    { id: '2', label: 'Доставка' },
    { id: '3', label: 'Оплата' },
  ]}
  currentStep={1}
/>`,
    preview: () => (
      <Stepper
        steps={[
          { id: '1', label: 'Корзина' },
          { id: '2', label: 'Доставка' },
          { id: '3', label: 'Оплата' },
        ]}
        currentStep={1}
      />
    ),
  },
  {
    id: 'carousel',
    name: 'Carousel',
    category: 'content',
    description: 'Карусель слайдов с данными из массива sliders (заглушка). Точки-индикаторы, overlay с текстом.',
    props: [
      { name: 'data', type: 'SliderItem[]', description: 'Массив слайдов', defaultValue: 'sliders из mocks' },
      { name: 'onSlidePress', type: '(item) => void', description: 'Нажатие на слайд' },
      { name: 'autoPlay', type: 'boolean', description: 'Автопрокрутка', defaultValue: 'false' },
    ],
    code: `import { Carousel, sliders } from './src';

<Carousel
  data={sliders}
  onSlidePress={(item) => console.log(item.link)}
/>`,
    preview: () => <Carousel data={sliders.slice(0, 2)} />,
  },
  {
    id: 'faq',
    name: 'FAQ',
    category: 'content',
    description: 'Аккордеон вопрос-ответ с анимацией раскрытия. Данные из faqItems.',
    props: [
      { name: 'data', type: 'FaqItem[]', description: 'Массив вопросов', defaultValue: 'faqItems из mocks' },
      { name: 'allowMultiple', type: 'boolean', description: 'Несколько открытых', defaultValue: 'false' },
    ],
    code: `import { FAQ, faqItems } from './src';

<FAQ data={faqItems} allowMultiple={false} />`,
    preview: () => <FAQ data={faqItems.slice(0, 2)} />,
  },
  {
    id: 'product-card',
    name: 'ProductCard',
    category: 'ecommerce',
    description: 'Карточка товара: фото, название, цена, скидка, рейтинг, статус наличия.',
    props: [
      { name: 'product', type: 'Product', description: 'Объект товара' },
      { name: 'onPress', type: '(product) => void', description: 'Открыть товар' },
    ],
    code: `import { ProductCard, products } from './src';

<ProductCard product={products[0]} onPress={(p) => navigation.navigate('Product', { id: p.id })} />`,
    preview: () => <ProductCard product={products[0]} onPress={noop} />,
  },
  {
    id: 'product-list',
    name: 'ProductList',
    category: 'ecommerce',
    description: 'Сетка товаров из массива products. Настраиваемое число колонок.',
    props: [
      { name: 'data', type: 'Product[]', description: 'Товары', defaultValue: 'products из mocks' },
      { name: 'numColumns', type: 'number', description: 'Колонки', defaultValue: '2' },
      { name: 'onProductPress', type: '(product) => void', description: 'Нажатие' },
    ],
    code: `import { ProductList, products } from './src';

<ProductList data={products} numColumns={2} onProductPress={(p) => {}} />`,
    preview: () => <ProductList data={products.slice(0, 2)} numColumns={2} />,
  },
  {
    id: 'category-list',
    name: 'CategoryList',
    category: 'ecommerce',
    description: 'Горизонтальный скролл категорий с иконками/фото.',
    props: [
      { name: 'data', type: 'Category[]', description: 'Категории', defaultValue: 'categories из mocks' },
      { name: 'onCategoryPress', type: '(category) => void', description: 'Выбор категории' },
    ],
    code: `import { CategoryList, categories } from './src';

<CategoryList data={categories} onCategoryPress={(c) => filterBy(c.id)} />`,
    preview: () => <CategoryList />,
  },
  {
    id: 'cart-item',
    name: 'CartItem',
    category: 'ecommerce',
    description: 'Позиция в корзине: фото, название, цена, +/- количество, удаление.',
    props: [
      { name: 'item', type: 'CartItem', description: 'Позиция корзины' },
      { name: 'onQuantityChange', type: '(id, qty) => void', description: 'Изменение кол-ва' },
      { name: 'onRemove', type: '(id) => void', description: 'Удаление' },
    ],
    code: `import { CartItem, cartItems } from './src';

<CartItem
  item={cartItems[0]}
  onQuantityChange={(id, qty) => updateQty(id, qty)}
  onRemove={(id) => removeItem(id)}
/>`,
    preview: () => <CartItem item={cartItems[0]} onQuantityChange={noop} onRemove={noop} />,
  },
  {
    id: 'cart',
    name: 'Cart',
    category: 'ecommerce',
    description: 'Полный экран корзины с итогом и кнопкой оформления. Пустое состояние встроено.',
    props: [
      { name: 'items', type: 'CartItem[]', description: 'Позиции', defaultValue: 'cartItems из mocks' },
      { name: 'onCheckout', type: '() => void', description: 'Оформить заказ' },
      { name: 'onQuantityChange', type: '(id, qty) => void', description: 'Количество' },
      { name: 'onRemove', type: '(id) => void', description: 'Удаление' },
    ],
    code: `import { Cart, cartItems } from './src';

<Cart
  items={cartItems}
  onCheckout={() => navigation.navigate('Checkout')}
  onQuantityChange={updateQty}
  onRemove={removeItem}
/>`,
    preview: () => <View style={{ height: 280 }}><Cart items={cartItems.slice(0, 1)} onCheckout={noop} /></View>,
  },
  {
    id: 'checkout',
    name: 'Checkout',
    category: 'ecommerce',
    description: 'Форма оформления заказа: контакты, адрес, итоги.',
    props: [
      { name: 'summary', type: 'OrderSummaryData', description: 'Итоги заказа', defaultValue: 'orderSummary из mocks' },
      { name: 'onSubmit', type: '(data: CheckoutFormData) => void', description: 'Отправка заказа' },
    ],
    code: `import { Checkout, orderSummary } from './src';

<Checkout summary={orderSummary} onSubmit={(data) => createOrder(data)} />`,
    preview: () => <View style={{ height: 400 }}><Checkout onSubmit={noop} /></View>,
  },
  {
    id: 'order-summary',
    name: 'OrderSummary',
    category: 'ecommerce',
    description: 'Блок итогов: товары, доставка, скидка, итого.',
    props: [
      { name: 'data', type: 'OrderSummaryData', description: 'Суммы', defaultValue: 'orderSummary из mocks' },
    ],
    code: `import { OrderSummary, orderSummary } from './src';

<OrderSummary data={orderSummary} />`,
    preview: () => <OrderSummary data={orderSummary} />,
  },
  {
    id: 'quantity-selector',
    name: 'QuantitySelector',
    category: 'ecommerce',
    description: 'Счётчик количества с кнопками +/- и min/max.',
    props: [
      { name: 'value', type: 'number', description: 'Текущее значение' },
      { name: 'min', type: 'number', description: 'Минимум', defaultValue: '1' },
      { name: 'max', type: 'number', description: 'Максимум', defaultValue: '99' },
      { name: 'onChange', type: '(value: number) => void', description: 'Изменение' },
    ],
    code: `import { QuantitySelector } from './src';

<QuantitySelector value={qty} onChange={setQty} min={1} max={10} />`,
    preview: () => {
      const Preview = () => {
        const [qty, setQty] = useState(2);
        return <QuantitySelector value={qty} onChange={setQty} />;
      };
      return <Preview />;
    },
  },
  {
    id: 'price-tag',
    name: 'PriceTag',
    category: 'ecommerce',
    description: 'Цена со старой ценой и процентом скидки.',
    props: [
      { name: 'price', type: 'number', description: 'Текущая цена' },
      { name: 'oldPrice', type: 'number', description: 'Старая цена' },
      { name: 'size', type: 'sm | md | lg', description: 'Размер', defaultValue: 'md' },
      { name: 'currency', type: 'string', description: 'Валюта', defaultValue: '₽' },
    ],
    code: `import { PriceTag } from './src';

<PriceTag price={4990} oldPrice={6990} size="lg" />`,
    preview: () => <PriceTag price={4990} oldPrice={6990} />,
  },
  {
    id: 'promo-code',
    name: 'PromoCode',
    category: 'ecommerce',
    description: 'Поле ввода промокода с кнопкой применения и состоянием «применён».',
    props: [
      { name: 'onApply', type: '(code: string) => void', description: 'Применить код' },
      { name: 'onRemove', type: '() => void', description: 'Удалить код' },
      { name: 'appliedCode', type: 'string', description: 'Применённый код' },
    ],
    code: `import { PromoCode } from './src';

<PromoCode onApply={(code) => applyPromo(code)} appliedCode={promo} onRemove={clearPromo} />`,
    preview: () => <PromoCode onApply={noop} />,
  },
];

export const getComponentById = (id: string) => componentRegistry.find((c) => c.id === id);

export const getComponentsByCategory = (category: string) =>
  category === 'all' ? componentRegistry : componentRegistry.filter((c) => c.category === category);
