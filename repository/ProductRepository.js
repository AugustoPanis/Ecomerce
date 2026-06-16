import Database from '../database/Database.js';
import { Product } from '../models/Product.js';

export const ProductRepository = {
  findAll() {
    return Database.getCollection('products').map(p => new Product(p));
  },
  findById(id) {
    const p = Database.getCollection('products').find(p => p.id === id);
    return p ? new Product(p) : null;
  },
  findByCategory(category) {
    return Database.getCollection('products')
      .filter(p => p.category === category)
      .map(p => new Product(p));
  },
  search(query) {
    const q = query.toLowerCase();
    return Database.getCollection('products')
      .filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .map(p => new Product(p));
  },
  updateStock(id, qty) {
    const products = Database.getCollection('products');
    const idx = products.findIndex(p => p.id === id);
    if (idx !== -1) {
      products[idx].stock -= qty;
      Database.setCollection('products', products);
    }
  },
  save(product) {
    const products = Database.getCollection('products');
    products.push({ ...product });
    Database.setCollection('products', products);
    return new Product(product);
  },
  update(id, data) {
    const products = Database.getCollection('products');
    const idx = products.findIndex(p => p.id === id);
    if (idx !== -1) {
      products[idx] = { ...products[idx], ...data };
      Database.setCollection('products', products);
      return new Product(products[idx]);
    }
    return null;
  },
  delete(id) {
    const products = Database.getCollection('products').filter(p => p.id !== id);
    Database.setCollection('products', products);
  },
  nextId() {
    const products = Database.getCollection('products');
    return products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
  },
};
