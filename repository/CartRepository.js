import Database from '../database/Database.js';
import { CartItem } from '../models/CartItem.js';

export const CartRepository = {
  getAll() {
    return Database.getCollection('cart').map(i => new CartItem(i));
  },
  save(items) {
    Database.setCollection('cart', items.map(i => ({ ...i })));
  },
  clear() {
    Database.setCollection('cart', []);
  },
};
