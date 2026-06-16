export class Product {
  constructor({ id, name, category, price, stock, image, description, rating = 5, reviews = 0 }) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.price = price;
    this.stock = stock;
    this.image = image;
    this.description = description;
    this.rating = rating;
    this.reviews = reviews;
  }
  get formattedPrice() {
    return this.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
  get inStock() { return this.stock > 0; }
}
