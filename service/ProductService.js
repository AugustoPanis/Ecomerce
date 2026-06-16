import { ProductRepository } from '../repository/ProductRepository.js';

export const ProductService = {
  getAll() { return ProductRepository.findAll(); },
  getById(id) { return ProductRepository.findById(Number(id)); },
  getByCategory(cat) { return ProductRepository.findByCategory(cat); },
  search(q) { return ProductRepository.search(q); },
  getCategories() {
    const all = ProductRepository.findAll();
    return [...new Set(all.map(p => p.category))];
  },
  getFeatured() { return ProductRepository.findAll().slice(0, 6); },

  create(data) {
    if (!data.name || !data.price || !data.category) {
      throw new Error('Nome, preço e categoria são obrigatórios.');
    }
    const product = {
      id: ProductRepository.nextId(),
      name: data.name,
      category: data.category,
      price: Number(data.price),
      stock: Number(data.stock) || 0,
      image: data.image || '📦',
      description: data.description || '',
      rating: 5,
      reviews: 0,
    };
    return ProductRepository.save(product);
  },

  update(id, data) {
    if (!data.name || !data.price || !data.category) {
      throw new Error('Nome, preço e categoria são obrigatórios.');
    }
    return ProductRepository.update(Number(id), {
      name: data.name,
      category: data.category,
      price: Number(data.price),
      stock: Number(data.stock) || 0,
      image: data.image || '📦',
      description: data.description || '',
    });
  },

  delete(id) {
    ProductRepository.delete(Number(id));
  },
};
