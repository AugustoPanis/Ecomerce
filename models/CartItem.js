export class CartItem {
  constructor({ productId, name, price, image, quantity = 1 }) {
    this.productId = productId;
    this.name = name;
    this.price = price;
    this.image = image;
    this.quantity = quantity;
  }
  get subtotal() { return this.price * this.quantity; }
  get formattedSubtotal() {
    return this.subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
