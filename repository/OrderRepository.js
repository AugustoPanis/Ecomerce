import Database from '../database/Database.js';
import { Order } from '../models/Order.js';

export const OrderRepository = {
  findAll() {
    return Database.getCollection('orders').map(o => new Order(o));
  },
  findByUser(userId) {
    return Database.getCollection('orders')
      .filter(o => o.userId === userId)
      .map(o => new Order(o));
  },
  save(order) {
    const orders = Database.getCollection('orders');
    orders.push({ ...order });
    Database.setCollection('orders', orders);
    return new Order(order);
  },
  nextId() {
    const orders = Database.getCollection('orders');
    return orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1;
  },
};
