import { CartRepository }    from '../repository/CartRepository.js';
import { CartItem }          from '../models/CartItem.js';

export const CartService = {
  getCart() { return CartRepository.getAll(); },

  addItem(product, quantity = 1) {
    const items = CartRepository.getAll();
    const existing = items.find(i => i.productId === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push(new CartItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      }));
    }
    CartRepository.save(items);
    return items;
  },

  removeItem(productId) {
    const items = CartRepository.getAll().filter(i => i.productId !== productId);
    CartRepository.save(items);
    return items;
  },

  updateQuantity(productId, quantity) {
    const items = CartRepository.getAll();
    const item = items.find(i => i.productId === productId);
    if (item) {
      if (quantity <= 0) return this.removeItem(productId);
      item.quantity = quantity;
      CartRepository.save(items);
    }
    return CartRepository.getAll();
  },

  getTotal() {
    return CartRepository.getAll().reduce((sum, i) => sum + i.subtotal, 0);
  },

  getCount() {
    return CartRepository.getAll().reduce((sum, i) => sum + i.quantity, 0);
  },

  clear() { CartRepository.clear(); },
};
