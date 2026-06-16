import { OrderRepository }   from '../repository/OrderRepository.js';
import { ProductRepository } from '../repository/ProductRepository.js';
import { CartRepository }    from '../repository/CartRepository.js';
import { CartService }       from './CartService.js';
import { Order }             from '../models/Order.js';

export const OrderService = {
  getMyOrders(userId) { return OrderRepository.findByUser(userId); },

  checkout(userId) {
    const items = CartService.getCart();
    if (!items.length) throw new Error('Carrinho vazio.');
    const total = CartService.getTotal();
    const order = new Order({
      id: OrderRepository.nextId(),
      userId,
      items: items.map(i => ({ ...i })),
      total,
      status: 'processing',
    });
    items.forEach(i => ProductRepository.updateStock(i.productId, i.quantity));
    CartRepository.clear();
    return OrderRepository.save(order);
  },
};
