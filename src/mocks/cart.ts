import { CartItemData } from '../types';
import { products } from './products';

export const cartItems: CartItemData[] = [
  { id: 'c1', product: products[0], quantity: 1 },
  { id: 'c2', product: products[2], quantity: 2 },
];

export const orderSummary = {
  subtotal: 11970,
  delivery: 0,
  discount: 500,
  total: 11470,
};
