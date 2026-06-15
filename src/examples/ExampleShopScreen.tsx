import React, { useState } from 'react';
import { View, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import {
  MobileHeader,
  Carousel,
  Section,
  CategoryList,
  ProductList,
  FAQ,
  BottomTabs,
  Drawer,
  Cart,
  Checkout,
  PromoCode,
  Chip,
  Button,
} from '../index';
import { bottomTabItems, drawerItems } from '../mocks';

/**
 * Пример экрана — скопируйте в свой Expo/RN проект
 * и подключите компоненты по необходимости.
 */
export const ExampleShopScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState('');

  const renderContent = () => {
    switch (activeTab) {
      case 'cart':
        return <Cart onCheckout={() => setActiveTab('checkout')} />;
      case 'checkout':
        return <Checkout onSubmit={(data) => console.log('Order:', data)} />;
      case 'catalog':
        return <ProductList />;
      default:
        return (
          <ScrollView>
            <Carousel />
            <Section title="Категории" actionLabel="Все" onAction={() => setActiveTab('catalog')}>
              <CategoryList />
            </Section>
            <Section title="Популярное" subtitle="Лучшие предложения">
              <ProductList />
            </Section>
            <Section title="Фильтры">
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                <Chip label="Новинки" active />
                <Chip label="Скидки" />
                <Chip label="Хиты" />
              </View>
            </Section>
            <Section title="Промокод">
              <PromoCode onApply={(code) => console.log('Promo:', code)} />
            </Section>
            <Section title="FAQ">
              <FAQ />
            </Section>
            <Button title="Открыть меню" variant="outline" onPress={() => setDrawerOpen(true)} />
          </ScrollView>
        );
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <StatusBar barStyle="dark-content" />
      <MobileHeader
        searchValue={search}
        onSearchChange={setSearch}
        onMenuPress={() => setDrawerOpen(true)}
        cartCount={2}
        onCartPress={() => setActiveTab('cart')}
      />
      <View style={{ flex: 1 }}>{renderContent()}</View>
      <BottomTabs items={bottomTabItems} activeId={activeTab} onChange={setActiveTab} />
      <Drawer
        visible={drawerOpen}
        items={drawerItems}
        activeId={activeTab}
        title="Магазин"
        subtitle="Добро пожаловать!"
        onClose={() => setDrawerOpen(false)}
        onItemPress={(item) => {
          setActiveTab(item.id);
          setDrawerOpen(false);
        }}
      />
    </SafeAreaView>
  );
};
